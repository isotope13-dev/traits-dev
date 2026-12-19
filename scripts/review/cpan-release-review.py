#!/usr/bin/env python3
"""Review a CPAN release against approved, independently collected evidence."""

import argparse
from datetime import datetime, timezone
from decimal import Decimal
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[2]
IDENTITY = ("distribution", "version", "author")
SHA256 = re.compile(r"[0-9a-f]{64}")
EVIDENCE = {
    "publishing": ("permissions", "events"),
    "agents": ("inventory",),
    "mirrors": ("views",),
    "dependencies": ("environments",),
    "provenance": ("verification",),
    "runtime": ("environments",),
    "reports": ("tests", "advisories"),
}
PROVENANCE = ("verifier", "builder", "workflow", "source", "revision")
EXIT = {"pass": 0, "block": 1, "review": 2, "incomplete": 3}


def unique_keys(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("duplicate key in JSON")
        result[key] = value
    return result


def invalid_number(_):
    raise ValueError("non-finite number in JSON")


def parse_json(data):
    return json.loads(data, object_pairs_hook=unique_keys, parse_constant=invalid_number,
                      parse_float=Decimal)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def digest(value):
    return isinstance(value, str) and SHA256.fullmatch(value)


def timestamp(value):
    require(isinstance(value, str), "expected an RFC 3339 timestamp")
    require("T" in value and value.endswith("Z"), "expected a UTC timestamp ending in Z")
    try:
        return datetime.fromisoformat(value[:-1] + "+00:00")
    except ValueError:
        raise ValueError("invalid UTC timestamp") from None


def file_digest(path):
    sha = hashlib.sha256()
    with path.open("rb") as source:
        for data in iter(lambda: source.read(1024 * 1024), b""):
            sha.update(data)
    return sha.hexdigest()


def differences(expected, actual, path):
    """Compare normalized evidence without reporting the raw values."""
    if type(expected) is not type(actual):
        yield ("mismatch", path)
    elif isinstance(expected, dict):
        for key in sorted(expected.keys() | actual.keys()):
            if key not in actual:
                yield ("missing", path + [key])
            elif key not in expected:
                yield ("unexpected", path + [key])
            else:
                yield from differences(expected[key], actual[key], path + [key])
    elif isinstance(expected, list):
        if len(expected) != len(actual):
            yield ("mismatch", path)
        else:
            for index, (left, right) in enumerate(zip(expected, actual)):
                yield from differences(left, right, path + [index])
    elif expected != actual:
        yield ("mismatch", path)


def issue(issues, severity, code, path, **details):
    issues.append({"severity": severity, "code": code, "path": path, **details})


def identity(record):
    require(isinstance(record, dict), "missing release identity")
    require(all(isinstance(record.get(key), str) and record[key] for key in IDENTITY),
            "release requires distribution, version and author")
    require(digest(record.get("sha256")), "release requires its SHA-256 digest")
    return {key: record[key] for key in (*IDENTITY, "sha256")}


def records(value, keys, message, allow_empty=False):
    require(isinstance(value, dict) and (value or allow_empty), message)
    require(all(isinstance(entry, dict) and all(
        digest(entry.get(key)) if key == "sha256" else isinstance(entry.get(key), str) and entry[key]
        for key in keys
    ) for entry in value.values()), message)


def evidence_values(domain, value, subject):
    require(isinstance(value, dict), f"{domain} values must be an object")
    for key in EVIDENCE[domain]:
        require(isinstance(value.get(key), dict), f"{domain} requires an object for {key}")
    if domain in {"mirrors", "dependencies", "runtime"}:
        key = EVIDENCE[domain][0]
        require(value[key] and all(isinstance(x, dict) for x in value[key].values()),
                f"{domain} requires at least one named view or environment")
    if domain == "publishing":
        require(value["permissions"], "publishing requires a permission snapshot")
        records(value["events"], (*IDENTITY, "sha256", "publisher"),
                "publishing events require release identities and publishers")
        require(any(event["sha256"] == subject for event in value["events"].values()),
                "publishing observations have no event for this artifact")
    if domain == "agents":
        require(value["inventory"] and all(isinstance(x, dict) for x in value["inventory"].values()),
                "agent inventory requires at least one named environment")
    if domain == "mirrors":
        records(value["views"], ("version", "sha256"), "mirror views require versions and digests")
    if domain == "dependencies":
        for environment in value["environments"].values():
            records(environment, ("version", "origin", "sha256"),
                    "dependencies require versions, origins and digests", allow_empty=True)
    if domain == "runtime":
        for environment in value["environments"].values():
            require(isinstance(environment.get("outcomes"), dict) and environment["outcomes"],
                    "runtime environments require contract outcomes")
            native = environment.get("native_artifacts")
            require(isinstance(native, dict) and all(digest(sha) for sha in native.values()),
                    "runtime environments require a native artifact digest inventory")
    if domain == "reports":
        for key in ("tests", "advisories"):
            records(value[key], ("sha256", "status"), f"{key} require artifact digests and statuses")
            require(all(record["sha256"] == subject for record in value[key].values()),
                    f"{key} refer to a different artifact")
    if domain == "provenance":
        verification = value["verification"]
        require(all(isinstance(verification.get(key), str) and verification[key] for key in PROVENANCE),
                "provenance requires verifier, builder, workflow, source and revision")
        require(type(verification.get("verified")) is bool and digest(verification.get("sha256")),
                "provenance requires a verification result and subject digest")
    return value


def review_evidence(approved, observed, scanned_sha, now, issues):
    require(type(approved.get("schema")) is int and approved["schema"] == 1, "unsupported approval schema")
    require(type(observed.get("schema")) is int and observed["schema"] == 1, "unsupported evidence schema")
    expected = identity(approved.get("release"))
    reported = identity(observed.get("release"))
    for change, path in differences(expected, reported, ["release"]):
        issue(issues, "block", f"release.{change}", path)
    if scanned_sha != expected["sha256"]:
        issue(issues, "block", "release.artifact_digest", ["release", "sha256"])

    start = timestamp(approved.get("valid_from"))
    end = timestamp(approved.get("valid_until"))
    require(start < end, "invalid approval window")
    if not start <= now < end:
        issue(issues, "incomplete", "approval.outside_window", ["approval"])

    policy, observations = approved.get("checks"), observed.get("checks")
    require(isinstance(policy, dict) and isinstance(observations, dict), "expected checks objects")
    for domain in policy.keys() - EVIDENCE.keys():
        issue(issues, "incomplete", "approval.unknown_check", ["checks", domain])
    for domain in EVIDENCE:
        path = ["checks", domain]
        try:
            baseline = evidence_values(domain, policy.get(domain), expected["sha256"])
            receipt = observations.get(domain)
            require(isinstance(receipt, dict), f"missing {domain} receipt")
            captured = timestamp(receipt.get("captured_at"))
            require(start <= captured <= now and captured < end,
                    f"{domain} observation outside approval window")
            require(receipt.get("subject_sha256") == scanned_sha,
                    f"{domain} receipt belongs to a different artifact")
            values = evidence_values(domain, receipt.get("values"), scanned_sha)
        except (TypeError, ValueError) as error:
            issue(issues, "incomplete", "evidence.unusable", path, reason=str(error))
            continue

        if domain == "provenance":
            for record in (baseline, values):
                verification = record["verification"]
                if not verification["verified"] or verification["sha256"] != scanned_sha:
                    issue(issues, "block", "provenance.verification_failed", path)
                    break
        if domain == "mirrors":
            for mirror, view in sorted(values["views"].items()):
                if view.get("version") != expected["version"] or view.get("sha256") != scanned_sha:
                    issue(issues, "block", "mirror.unexpected_release", path + ["views", mirror])
        if domain == "reports":
            for feed, advisory in sorted(values["advisories"].items()):
                advisory_path = path + ["advisories", feed]
                if advisory["status"] in {"affected", "withdrawn"}:
                    issue(issues, "block", "advisory.affected_release", advisory_path)
                elif advisory["status"] != "clear":
                    issue(issues, "incomplete", "advisory.unknown_status", advisory_path)
        for change, field in differences(baseline, values, path):
            severity = "incomplete" if change == "missing" else "review"
            issue(issues, severity, "evidence." + change, field)
    return start <= now < end and expected["sha256"] == scanned_sha


def scan_report(data, scanned_sha, issues, reviewed_members=None):
    """Read a single Atomscan v8 envelope and preserve member-level findings."""
    lines = data.splitlines()
    require(lines, "Atomscan returned no report")
    header = parse_json(lines[0])
    require(isinstance(header, dict) and header.get("v") == 8, "Atomscan returned no full v8 report")
    count = header.get("files")
    require(type(count) is int and 0 < count < len(lines), "invalid Atomscan file count")
    files = [parse_json(line) for line in lines[1:count + 1]]
    require(isinstance(files[0], dict) and files[0].get("sha256") == scanned_sha,
            "Atomscan report belongs to a different artifact")
    reports = {hashlib.sha256(line).hexdigest(): parse_json(line) for line in lines[count + 1:]}
    member_paths = {}
    for record in files:
        require(isinstance(record, dict) and digest(record.get("sha256")), "invalid Atomscan file record")
        if "contents" not in record:
            continue
        contents = record["contents"]
        require(isinstance(contents, dict), "invalid Atomscan contents record")
        children, paths = contents.get("children"), contents.get("paths")
        require(isinstance(children, list) and isinstance(paths, list) and len(children) == len(paths),
                "invalid Atomscan member inventory")
        for child, name in zip(children, paths):
            require(type(child) is int and 0 < child < count and isinstance(name, str),
                    "invalid Atomscan member reference")
            member_paths.setdefault(child, name)
    for index, record in enumerate(files):
        path = ["scan", record["sha256"]]
        if index in member_paths:
            path.append(member_paths[index])
        verdict = record.get("verdict")
        if not isinstance(verdict, dict) or verdict.get("outcome") != "ok":
            if (verdict is None and index in member_paths and reviewed_members
                    and reviewed_members.get(member_paths[index]) == record["sha256"]):
                issue(issues, "info", "scan.reviewed_member", path)
                continue
            issue(issues, "incomplete", "scan.unanalyzed_file", path)
            continue
        grade = verdict.get("class")
        if grade == "hostile":
            issue(issues, "block", "scan.hostile", path)
        elif grade in {"suspicious", "dual-use"}:
            issue(issues, "review", "scan.suspicious", path)
        elif grade != "benign":
            issue(issues, "incomplete", "scan.unknown_verdict", path)
        report = reports.get(record.get("report"))
        if not isinstance(report, dict) or not isinstance(report.get("traits"), list):
            issue(issues, "incomplete", "scan.missing_report", path)
            continue
        for trait in report["traits"]:
            require(isinstance(trait, dict) and type(trait.get("crit")) is int
                    and isinstance(trait.get("id"), str), "invalid Atomscan trait")
            if trait["crit"] >= 4:
                issue(issues, "review", "scan.static_finding", path,
                      trait=trait["id"], criticality=trait["crit"])
    metadata = header.get("scan")
    require(isinstance(metadata, dict), "Atomscan report is missing scan metadata")
    return {key: metadata[key] for key in ("engine", "ruleset", "feed")
            if isinstance(metadata.get(key), str)}


def run_scan(executable, artifact, scanned_sha, timeout, issues, reviewed_members=None):
    env = dict(os.environ, CLEAVE_TRAITS_DIR=str(ROOT), SCAN_NO_ANALYSIS_CACHE="1")
    try:
        result = subprocess.run(
            [executable, "--offline", "--mode", "slow", "--follow=none",
             "--all-members", "-f", "json-full", str(artifact)],
            env=env, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=timeout,
        )
        require(result.returncode in (0, 1, 2), f"Atomscan exited with status {result.returncode}")
        if re.search(rb"skipped (?:\d+ )?trait file", result.stderr):
            issue(issues, "incomplete", "scan.skipped_traits", ["scan"])
        return scan_report(result.stdout, scanned_sha, issues, reviewed_members)
    except (OSError, ValueError, TypeError, RecursionError, subprocess.TimeoutExpired) as error:
        issue(issues, "incomplete", "scan.unavailable", ["scan"], reason=str(error))
        return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--approved", required=True, type=Path)
    parser.add_argument("--observed", required=True, type=Path)
    parser.add_argument("--atomscan", default="atomscan")
    parser.add_argument("--scan-timeout", type=int, default=120)
    parser.add_argument("artifact", type=Path)
    args = parser.parse_args()
    if args.scan_timeout <= 0:
        parser.error("--scan-timeout must be positive")

    issues = []
    sha, scan = None, None
    try:
        require(args.artifact.is_file(), "artifact must be a regular file")
        with tempfile.TemporaryDirectory(prefix="cpan-release-review-") as directory:
            snapshot = Path(directory) / args.artifact.name
            shutil.copyfile(args.artifact, snapshot)
            sha = file_digest(snapshot)
            accepted_members = {}
            try:
                approved = parse_json(args.approved.read_bytes())
                observed = parse_json(args.observed.read_bytes())
                require(isinstance(approved, dict) and isinstance(observed, dict), "expected JSON objects")
                reviewed_members = approved.get("reviewed_members", {})
                require(isinstance(reviewed_members, dict) and all(
                    name and digest(sha256) for name, sha256 in reviewed_members.items()
                ), "reviewed_members must map archive paths to SHA-256 digests")
                if review_evidence(approved, observed, sha, datetime.now(timezone.utc), issues):
                    accepted_members = reviewed_members
            except (OSError, ValueError, TypeError, RecursionError) as error:
                issue(issues, "incomplete", "review.input_error", [], reason=str(error))
            scan = run_scan(args.atomscan, snapshot, sha, args.scan_timeout, issues, accepted_members)
    except (OSError, ValueError, TypeError, RecursionError) as error:
        issue(issues, "incomplete", "review.input_error", [], reason=str(error))

    severities = {finding["severity"] for finding in issues}
    decision = next((level for level in ("block", "incomplete", "review") if level in severities), "pass")
    print(json.dumps({"decision": decision, "sha256": sha, "scan": scan, "issues": issues}, indent=2))
    return EXIT[decision]


if __name__ == "__main__":
    raise SystemExit(main())

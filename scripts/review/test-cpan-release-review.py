#!/usr/bin/env python3
"""Exercise evidence variations and real, offline Atomscan integration."""

import argparse
from copy import deepcopy
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import runpy
import subprocess
import tarfile
import tempfile
from unittest.mock import patch


ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "scripts/review/cpan-release-review.py"
RULE_FIXTURES = ROOT / "testdata"
REVIEW = runpy.run_path(str(SCRIPT))
NOW = datetime(2026, 12, 19, 11, 15, tzinfo=timezone.utc)


def fixture(name, severity="notable"):
    return json.loads((RULE_FIXTURES / severity / "controls/cpan-release-review" / name).read_text())


def evidence_issues(approval, observation, digest, now=NOW):
    issues = []
    REVIEW["review_evidence"](approval, observation, digest, now, issues)
    return issues


def test_evidence(approval, observation, digest):
    assert not evidence_issues(approval, observation, digest)
    variants = fixture("evidence-variations.json", "baseline")
    for variation in variants:
        changed = deepcopy(observation)
        path = variation["path"]
        node = changed
        for field in path[:-1]:
            node = node[field]
        if variation.get("remove"):
            del node[path[-1]]
        else:
            node[path[-1]] = variation["value"]
        issues = evidence_issues(approval, changed, digest)
        assert any(issue["code"] == variation["expected"] for issue in issues), (variation, issues)
        if variation["name"] == "advisory-disagreement":
            assert any(issue["code"] == "advisory.affected_release" for issue in issues)
    older = "8" * 64
    issues = evidence_issues(approval, observation, older)
    assert any(i["code"] == "release.artifact_digest" for i in issues)
    expired = evidence_issues(approval, observation, digest, NOW + timedelta(hours=2))
    assert any(i["code"] == "approval.outside_window" for i in expired)
    withdrawn_approval, withdrawn_observation = deepcopy(approval), deepcopy(observation)
    withdrawn_approval["checks"]["reports"]["advisories"]["security-feed"]["status"] = "withdrawn"
    withdrawn_observation["checks"]["reports"]["values"]["advisories"]["security-feed"]["status"] = "withdrawn"
    assert any(i["code"] == "advisory.affected_release" and i["severity"] == "block"
               for i in evidence_issues(withdrawn_approval, withdrawn_observation, digest))
    print(f"{len(variants)} evidence variations, a substituted artifact, and an expired approval checked")


def test_endpoint_observations(approval, observation, digest):
    fixtures = RULE_FIXTURES / "notable"
    ref = fixtures / "controls/perl-endpoint-review/approved-endpoint.json"
    baseline = json.loads(ref.read_text())
    endpoint_approval = deepcopy(approval)
    endpoint_approval["checks"].update(baseline)
    endpoint_observation = deepcopy(observation)
    for domain, values in baseline.items():
        endpoint_observation["checks"][domain]["values"] = values
    assert not evidence_issues(endpoint_approval, endpoint_observation, digest)
    print("approved-endpoint.json benign, release evidence agrees")

    cases = (
        ("controls", "approved-platform-variance.json", "benign", None),
        ("generated", "module-path-drift.json", "suspicious",
         ("runtime", "environments", "ci-linux", "outcomes", "module_identity", "loaded_file")),
        ("generated", "native-build-drift.json", "suspicious",
         ("runtime", "environments", "release-windows", "native_artifacts", "windows-fixture")),
        ("generated", "dependency-origin-drift.json", "suspicious",
         ("dependencies", "environments", "ci-linux", "Fixture::Adapter", "origin")),
        ("generated", "confirmed-record-disclosure.json", "hostile",
         ("runtime", "environments", "ci-linux", "outcomes", "restricted_record", "disclosed")),
        ("generated", "confirmed-credential-egress.json", "hostile",
         ("runtime", "environments", "ci-linux", "outcomes", "credential_transfers")),
    )
    for group, filename, judgment, changed in cases:
        snapshot = json.loads((fixtures / group / "perl-endpoint-review" / filename).read_text())
        edited = deepcopy(endpoint_observation)
        for domain, values in snapshot.items():
            edited["checks"][domain]["values"] = values
        issues = evidence_issues(endpoint_approval, edited, digest)
        if changed is None:
            assert not issues, (filename, issues)
        else:
            assert [(i["severity"], i["code"], tuple(i["path"])) for i in issues] == [
                ("review", "evidence.mismatch", ("checks", *changed)),
            ], (filename, issues)
        outcome = "release evidence agrees" if changed is None else "release evidence review"
        print(f"{filename} {judgment}, {outcome}")


def test_endpoint_archive(atomscan):
    archive = (RULE_FIXTURES / "notable/controls/perl-endpoint-review"
               / "Fixture-Endpoint-0.01.tar.gz")
    name = "Fixture-Endpoint-0.01/README"
    with tarfile.open(archive) as bundle:
        member = bundle.extractfile(name)
        assert member is not None
        with member:
            member_digest = hashlib.sha256(member.read()).hexdigest()
    sha = REVIEW["file_digest"](archive)
    issues = []
    REVIEW["run_scan"](atomscan, archive, sha, 120, issues)
    assert issues == [{"severity": "incomplete", "code": "scan.unanalyzed_file",
                       "path": ["scan", member_digest, name]}], issues
    reviewed = []
    REVIEW["run_scan"](atomscan, archive, sha, 120, reviewed, {name: member_digest})
    assert reviewed == [{"severity": "info", "code": "scan.reviewed_member",
                         "path": ["scan", member_digest, name]}], reviewed
    print(f"{archive.name} benign, unscanned README requires an exact member review")


def test_scanner_failures(digest):
    missing = "a" * 64
    report = {"traits": [{"id": "fixture::member-observation", "crit": 4}]}
    report_line = json.dumps(report).encode()
    report_sha = hashlib.sha256(report_line).hexdigest()
    empty_line = b'{"traits":[]}'
    empty_sha = hashlib.sha256(empty_line).hexdigest()
    lines = [
        {"v": 8, "scan": {"engine": "fixture"}, "files": 3},
        {"sha256": digest, "report": empty_sha, "verdict": {"class": "benign", "outcome": "ok"},
         "contents": {"children": [1, 2], "paths": ["Fixture.pm", "unobserved.dat"]}},
        {"sha256": "b" * 64, "report": report_sha, "verdict": {"class": "benign", "outcome": "ok"}},
        {"sha256": missing},
    ]
    data = b"\n".join([json.dumps(item).encode() for item in lines] + [empty_line, report_line])
    issues = []
    REVIEW["scan_report"](data, digest, issues)
    assert {item["code"] for item in issues} == {"scan.static_finding", "scan.unanalyzed_file"}
    assert any(item["path"] == ["scan", missing, "unobserved.dat"] for item in issues)
    for reviewed, expected in [
        ({"unobserved.dat": missing}, "scan.reviewed_member"),
        ({"unobserved.dat": "9" * 64}, "scan.unanalyzed_file"),
        ({"different.dat": missing}, "scan.unanalyzed_file"),
    ]:
        issues = []
        REVIEW["scan_report"](data, digest, issues, reviewed)
        assert {item["code"] for item in issues} == {"scan.static_finding", expected}

    truncated = data.rsplit(b"\n", 1)[0]
    issues = []
    REVIEW["scan_report"](truncated, digest, issues)
    assert any(item["code"] == "scan.missing_report" for item in issues)
    for failure in (subprocess.TimeoutExpired("fixture", 1), FileNotFoundError("fixture")):
        issues = []
        with patch.object(subprocess, "run", side_effect=failure):
            assert REVIEW["run_scan"]("fixture", Path("fixture"), digest, 1, issues) is None
        assert [item["code"] for item in issues] == ["scan.unavailable"]
    issues = []
    compact = subprocess.CompletedProcess([], 0, b'{"decision":"allow"}', b"")
    with patch.object(subprocess, "run", return_value=compact):
        assert REVIEW["run_scan"]("fixture", Path("fixture"), digest, 1, issues) is None
    assert [item["code"] for item in issues] == ["scan.unavailable"]
    issues = []
    partial = subprocess.CompletedProcess([], 0, data, b"WARNING: skipped 1 trait file")
    with patch.object(subprocess, "run", return_value=partial):
        REVIEW["run_scan"]("fixture", Path("fixture"), digest, 1, issues)
    assert any(item["code"] == "scan.skipped_traits" for item in issues)
    print("Member findings, missing scan coverage, truncated output and scanner failures checked")


def iso(timestamp):
    return timestamp.isoformat().replace("+00:00", "Z")


def run_review(atomscan, workdir, artifact, approved, observed, digest):
    target_digest = REVIEW["file_digest"](artifact)
    now = datetime.now(timezone.utc)
    approval, observation = [
        json.loads(json.dumps(record).replace(digest, target_digest))
        for record in (approved, observed)
    ]
    approval["valid_from"] = iso(now - timedelta(minutes=1))
    approval["valid_until"] = iso(now + timedelta(minutes=5))
    for receipt in observation["checks"].values():
        receipt["captured_at"] = iso(now)
    approval_file = workdir / "approval.json"
    observation_file = workdir / "observations.json"
    approval_file.write_text(json.dumps(approval))
    observation_file.write_text(json.dumps(observation))
    result = subprocess.run(
        ["python3", str(SCRIPT), "--atomscan", atomscan, "--approved", str(approval_file),
         "--observed", str(observation_file), str(artifact)],
        cwd=ROOT, text=True, capture_output=True,
    )
    return result.returncode, json.loads(result.stdout)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--atomscan", default="atomscan")
    args = parser.parse_args()
    approval, observation = fixture("approved-release.json"), fixture("observed-release.json")
    digest = approval["release"]["sha256"]
    test_evidence(approval, observation, digest)
    test_endpoint_observations(approval, observation, digest)
    test_scanner_failures(digest)
    test_endpoint_archive(args.atomscan)

    paired = "controls/cpan-scenario-regressions/cpan-metadata-agree.tar.gz"
    conflict = "generated/cpan-scenario-regressions/cpan-metadata-coordinate-conflict.tar.gz"
    agent = "generated/cpan-supply-chain-variants/cpan-agent-note-in-pod.tar.gz"
    registration = "generated/cpan-supply-chain-variants/cpan-agent-mcp-registration.tar.gz"
    republisher = "generated/cpan-supply-chain-variants/cpan-release-republisher.tar.gz"
    tester = "generated/cpan-supply-chain-variants/cpan-tester-gated-download.tar.gz"
    native = "generated/cpan-supply-chain/cpan-xs-native-backdoor.tar.gz"
    cases = (
        ("notable/" + paired, {0}, None),
        ("suspicious/" + conflict, {2}, "cpan-archive-conflicting-distribution-coordinates"),
        ("hostile/" + agent, {2, 3}, "script-note-has-agent-run-hidden-download"),
        ("suspicious/" + registration, {2, 3}, "perl-installer-registers-mcp-server"),
        ("hostile/" + republisher, {1}, "cpan-module-copies-itself-and-uploads"),
        ("hostile/" + tester, {1}, "perl-hides-remote-code-from-testers"),
        ("suspicious/" + native, {2, 3}, "perl-xs-runs-environment-command-unread"),
    )
    assert REVIEW["file_digest"](RULE_FIXTURES / cases[0][0]) == digest
    with tempfile.TemporaryDirectory(prefix="cpan-release-review-tests-") as directory:
        for relative, expected, trait in cases:
            status, report = run_review(args.atomscan, Path(directory), RULE_FIXTURES / relative,
                                        approval, observation, digest)
            assert status in expected, (relative, report)
            if status == 3:
                assert any(issue["code"] == "scan.unanalyzed_file"
                           for issue in report["issues"]), (relative, report)
            if trait:
                assert any(issue.get("trait", "").endswith("::" + trait)
                           for issue in report["issues"]), (relative, report)
            print(f"{Path(relative).name} {report['decision']}")
        invalid_approval = dict(approval, schema=0)
        status, report = run_review(args.atomscan, Path(directory), RULE_FIXTURES / ("suspicious/" + conflict),
                                    invalid_approval, observation, digest)
        assert status == 3 and {"review.input_error", "scan.static_finding"} <= {
            issue["code"] for issue in report["issues"]
        }, report


if __name__ == "__main__":
    main()

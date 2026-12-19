#!/usr/bin/env python3
"""Check remote execution findings and the archive members that justify them."""

import argparse
from hashlib import sha256
import json
import os
from pathlib import Path
import subprocess
import tarfile


ROOT = Path(__file__).resolve().parents[2]
FIXTURES = "generated/javascript-remote-execution"
EXECUTION = "objectives/execution/payload/network-script-eval"
MODULE = f"{EXECUTION}/response-body/eval-call::js-module-http-response-eval-loader"
CALLBACK = f"{EXECUTION}/response-body/eval-call::js-fetch-response-eval-callback"
EVAL = f"{EXECUTION}/in-process/javascript-eval::http-response-eval"
FUNCTION = f"{EXECUTION}/constructed::fetch-text-to-function-constructor"
VM = f"{EXECUTION}/vm::fetch-text-to-node-vm"
VM_SCRIPT = f"{EXECUTION}/vm::fetch-text-to-node-vm-script"
WORKFLOW = (
    "objectives/supply-chain/trojanized/ci-pipeline"
    "::credentialed-workflow-invokes-flagged-script"
)
INSTALL = "objectives/execution/trigger/package/lifecycle::npm-install-invokes-flagged-script"
ARCHIVES = {
    "credentialed-workflow.tgz": WORKFLOW,
    "workflow-npm-import.tgz": WORKFLOW,
    "npm-install-loader.tgz": INSTALL,
    "npm-install-import.tgz": INSTALL,
    "unrelated-workflow-step.tgz": None,
    "workflow-same-basename.tgz": None,
    "workflow-secret-shadowed.tgz": None,
    "npm-install-unrelated.tgz": None,
}
SOURCE_CASES = {
    "hostile": {
        "split-load.mjs": ({MODULE: 5}, (CALLBACK,)),
        "callback.mjs": ({CALLBACK: 5}, (MODULE,)),
        "callback-wrapper.mjs": ({CALLBACK: 5}, (MODULE,)),
    },
    "suspicious": {
        "deferred-eval.mjs": ({EVAL: 4}, (MODULE, CALLBACK)),
        "constructor.mjs": ({FUNCTION: 4}, (MODULE, CALLBACK, VM)),
        "vm-context.mjs": ({VM: 4}, (MODULE, CALLBACK, FUNCTION)),
        "vm-script.mjs": ({VM_SCRIPT: 4}, (MODULE, CALLBACK, VM)),
    },
    "notable": {
        "callback-unrelated.mjs": ({}, (CALLBACK, MODULE, EVAL)),
        "callback-local-value.mjs": ({}, (CALLBACK, MODULE, EVAL)),
        "vm-unrelated.mjs": ({}, (VM, MODULE, EVAL)),
    },
}


def trigger_owner(trait_id):
    return "package/.github/workflows/release.yml" if trait_id == WORKFLOW else "package/package.json"


def check_archive(name, files, expected):
    by_id = {file["id"]: file["path"].split("!!", 1)[-1] for file in files}
    matches = [
        (file, trait)
        for file in files
        for trait in file.get("traits", [])
        if trait["id"] in (WORKFLOW, INSTALL)
    ]
    if expected is None:
        assert not matches, (name, matches)
        return
    owner_matches = [
        trait for file, trait in matches
        if file["path"].endswith(f"!!{trigger_owner(expected)}")
    ]
    assert len(owner_matches) == 1, (name, matches)
    trait = owner_matches[0]
    assert trait["id"] == expected and trait["crit"] == 5, (name, trait)
    assert {by_id[ref["file"]] for ref in trait["from"]} == {"package/scripts/remote.mjs"}, (
        name, trait,
    )


def check_compact_scan(atomscan, inputs):
    env = dict(os.environ, CLEAVE_TRAITS_DIR=str(ROOT), SCAN_NO_ANALYSIS_CACHE="1")
    for path in inputs:
        expected = ARCHIVES[path.name]
        scan = subprocess.run(
            [atomscan, "--offline", "--mode", "slow", "--format", "json-full", str(path)],
            cwd=ROOT,
            env=env,
            text=True,
            stdout=subprocess.PIPE,
        )
        assert scan.returncode in (0, 1, 2), (path.name, scan.returncode)
        records = list(map(json.loads, scan.stdout.splitlines()))[1:]
        file_rows = [record for record in records if "sha256" in record]
        report_order = [row["report"] for row in file_rows if "report" in row]
        report_rows = [record for record in records if "sha256" not in record]
        assert len(report_order) == len(report_rows), path.name
        reports = dict(zip(report_order, report_rows))
        by_sha = {row["sha256"]: reports[row["report"]] for row in file_rows if "report" in row}
        matches = [
            (digest, trait)
            for digest, report in by_sha.items()
            for trait in report.get("traits", [])
            if trait["id"] in (WORKFLOW, INSTALL)
        ]
        if expected is None:
            assert not matches, (path.name, matches)
            continue
        with tarfile.open(path) as tar:
            owner = sha256(tar.extractfile(trigger_owner(expected)).read()).hexdigest()
            target = sha256(tar.extractfile("package/scripts/remote.mjs").read()).hexdigest()
        owner_matches = [trait for digest, trait in matches if digest == owner]
        assert len(owner_matches) == 1, (path.name, matches)
        trait = owner_matches[0]
        assert trait["id"] == expected and trait["crit"] == 5, (path.name, trait)
        assert {ref["sha256"] for ref in trait["from"]} == {target}, (path.name, trait)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cleave", required=True)
    parser.add_argument("--atomscan")
    args = parser.parse_args()
    inputs = [ROOT / "testdata" / "hostile" / FIXTURES / case for case in ARCHIVES]
    inputs.extend(
        ROOT / "testdata" / severity / FIXTURES / case
        for severity, cases in SOURCE_CASES.items()
        for case in cases
    )
    reports = subprocess.check_output(
        [args.cleave, "--traits-dir", str(ROOT), "--format", "json", "--min-crit", "notable",
         *map(str, inputs)],
        cwd=ROOT,
        text=True,
    )
    files = {
        Path(report["files"][0]["path"]).name: report["files"]
        for report in map(json.loads, reports.splitlines())
    }
    for name, expected in ARCHIVES.items():
        check_archive(name, files[name], expected)
    for cases in SOURCE_CASES.values():
        for name, (expected, absent) in cases.items():
            actual = {trait["id"]: trait["crit"] for trait in files[name][0].get("traits", [])}
            assert all(actual.get(key) == crit for key, crit in expected.items()), (name, actual)
            assert not set(absent).intersection(actual), (name, actual)
    print(f"Validated remote JavaScript findings and trigger attribution on {len(inputs)} fixtures")
    if args.atomscan:
        check_compact_scan(args.atomscan, inputs[:len(ARCHIVES)])
        print(f"Validated compact Atomscan trigger attribution on {len(ARCHIVES)} archives")


if __name__ == "__main__":
    main()

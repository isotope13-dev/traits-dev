#!/usr/bin/env python3
"""Check shell triage technique variants and benign counterexamples."""
import argparse
import json
import os
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[2]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cleave", default=str(ROOT.parent / "cleave/target/release/cleave"))
    parser.add_argument("--cases", type=Path, default=Path(__file__).with_suffix(".json"))
    args = parser.parse_args()
    cases = json.loads(args.cases.read_text())
    for path, case in cases.items():
        run = subprocess.run(
            [args.cleave, "--traits-dir", str(ROOT), "--format", "json", path],
            cwd=ROOT, env=dict(os.environ, CLEAVE_SKIP_CACHE="1"),
            capture_output=True, text=True,
        )
        if run.returncode != 0:
            raise SystemExit(run.stderr)
        traits = {t["id"]: t["crit"] for line in run.stdout.splitlines() if line
                  for f in json.loads(line)["files"] for t in f.get("traits", [])}
        assert not set(case["expected"]) - traits.keys(), (path, "missing", case["expected"])
        assert not set(case["absent"]) & traits.keys(), (path, "unexpected", case["absent"])
        severity = max(traits.values(), default=0)
        if case["level"] == "notable":
            assert severity < 4, (path, "benign counterexample has suspicious/hostile finding")
        elif case["level"] == "suspicious":
            assert severity == 4, (path, "expected suspicious finding")
        else:
            assert severity == 5, (path, "expected hostile finding")
    print(f"{len(cases)} shell triage regression cases passed")

if __name__ == "__main__":
    main()

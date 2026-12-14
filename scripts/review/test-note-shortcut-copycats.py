#!/usr/bin/env python3
"""Assert campaign-independent shortcut and PowerShell findings and decisions."""

import argparse
import json
import os
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[2]
DECOY = 'objectives/evasion/decoy/document::'
BASE64 = 'objectives/anti-static/obfuscation/encoding/base64::'
RUNNER = BASE64 + 'powershell-marked-text-base64-eval'
MARKED_DECODE = BASE64 + 'powershell-marked-text-base64-decode'
DECODE_EVAL = BASE64 + 'powershell-base64-result-eval'
OVERLAY = 'metadata/binary/layout/overlay::lnk-appended-document-zip'
COPYCAT_TRAITS = {
    DECOY + 'interpreter-shortcut-appends-document',
    DECOY + 'concealed-interpreter-shortcut-appends-document',
    DECOY + 'reconstructed-command-shortcut-appends-document',
    RUNNER,
    MARKED_DECODE,
    DECODE_EVAL,
    OVERLAY,
}
SEVERITY = {'notable': 3, 'suspicious': 4, 'hostile': 5}

# Cleave fixture severity and Atomscan policy are separate expectations.
SHORTCUTS = 'document-shortcut-copycats'
POWERSHELL = 'marked-note-powershell'
CASES = [
    ('hostile', SHORTCUTS, 'meeting-notes.zip', 'block', {
        OVERLAY, DECOY + 'interpreter-shortcut-appends-document',
        DECOY + 'concealed-interpreter-shortcut-appends-document',
    }),
    ('hostile', SHORTCUTS, 'rebuilt-agenda.zip', 'block', {
        OVERLAY, DECOY + 'interpreter-shortcut-appends-document',
        DECOY + 'reconstructed-command-shortcut-appends-document',
    }),
    ('suspicious', SHORTCUTS, 'budget-comment.zip', 'allow', {
        OVERLAY, DECOY + 'interpreter-shortcut-appends-document',
    }),
    ('notable', SHORTCUTS, 'document-link.lnk', 'allow', {OVERLAY}),
    ('notable', SHORTCUTS, 'non-document-overlay.lnk', 'allow', set()),
    ('notable', SHORTCUTS, 'unanchored-zip.lnk', 'allow', set()),
    ('suspicious', POWERSHELL, 'runner.ps1', 'allow', {RUNNER, MARKED_DECODE, DECODE_EVAL}),
    ('suspicious', POWERSHELL, 'web-runner.ps1', 'block', {RUNNER, MARKED_DECODE, DECODE_EVAL}),
    ('notable', POWERSHELL, 'print-only.ps1', 'allow', {MARKED_DECODE}),
    ('notable', POWERSHELL, 'overwritten-input.ps1', 'allow', {DECODE_EVAL}),
    ('notable', POWERSHELL, 'separate-decodes.ps1', 'allow', {MARKED_DECODE, DECODE_EVAL}),
    ('notable', POWERSHELL, 'unrelated-eval.ps1', 'allow', {MARKED_DECODE}),
    ('notable', POWERSHELL, 'save-note.ps1', 'allow', set()),
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cleave', default='../cleave/target/release/cleave')
    parser.add_argument('--atomscan', default='../scan/target/release/atomscan')
    args = parser.parse_args()
    paths = [ROOT / 'testdata' / severity / 'generated' / group / name
             for severity, group, name, _, _ in CASES]

    cleave = subprocess.run(
        [args.cleave, '--traits-dir', str(ROOT), '--json', *map(str, paths)],
        cwd=ROOT, check=True, text=True, capture_output=True,
    )
    files = {Path(file['path']): file for line in cleave.stdout.splitlines()
             for file in json.loads(line)['files']}
    for path, (severity, _, name, _, expected) in zip(paths, CASES):
        findings = files[path].get('traits', [])
        ids = {finding['id'] for finding in findings}
        actual = ids & COPYCAT_TRAITS
        if actual != expected:
            raise SystemExit(f'{name}: expected {sorted(expected)}, got {sorted(actual)}')
        highest = max((finding['crit'] for finding in findings), default=0)
        if highest != SEVERITY[severity]:
            raise SystemExit(f'{name}: expected Cleave severity {severity}, got {highest}')

    env = os.environ.copy()
    env.update(CLEAVE_TRAITS_DIR=str(ROOT), SCAN_NO_ANALYSIS_CACHE='1')
    scan = subprocess.run(
        [args.atomscan, '--offline', '--mode', 'slow', '--follow=none',
         '--format', 'json', *map(str, paths)],
        cwd=ROOT, env=env, text=True, capture_output=True,
    )
    if scan.returncode not in (0, 1, 2):
        raise SystemExit(f'Atomscan exited with status {scan.returncode}\n{scan.stderr}')
    decisions = {Path(report['path']): report['decision']
                 for report in map(json.loads, scan.stdout.splitlines())}
    for path, (_, _, name, decision, _) in zip(paths, CASES):
        actual = decisions.get(path)
        if actual != decision:
            raise SystemExit(f'{name}: expected Atomscan decision {decision}, got {actual}')
    print(f'Validated Cleave findings and offline Atomscan decisions for {len(CASES)} fixtures')


if __name__ == '__main__':
    main()

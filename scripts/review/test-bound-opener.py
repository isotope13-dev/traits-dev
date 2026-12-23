#!/usr/bin/env python3
"""Check detached opener exceptions against bound and unrelated children."""
import json
import os
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
# The legs of the `node-detached-os-default-handler-spawn` exception. A scan never
# reports an exception itself, so check the parsed calls that switch it on.
CALLS = 'metadata/lang/source/syntax/call/relationship::'
OPENERS = {CALLS + name for name in (
    'node-detached-platform-opener-call', 'node-detached-cross-platform-opener-call',
    'node-detached-opener-stored-child', 'node-detached-literal-opener-call',
    'node-detached-rundll-url-handler', 'node-detached-opener-via-helper')}
CLEAVE = os.environ.get('CLEAVE', '../cleave/target/release/cleave')

helper = """const {spawn} = require('child_process');
function launch(cmd, url) { return spawn(cmd, [url], {detached:true, stdio:'ignore'}).unref(); }
function openUrl(url) { const selected = process.platform === 'darwin' ? 'open' : 'xdg-open'; return launch(selected, url); }
"""
unrelated = """const {spawn} = require('child_process');
const documentation = ['open', 'xdg-open'];
spawn('node', ['worker.js'], {detached:true, stdio:'ignore'}).unref();
"""

with tempfile.TemporaryDirectory(prefix='bound-opener-') as temp:
    work = Path(temp)
    cases = []
    for name, source, expected in (
        ('helper', helper, True),
        ('helper-unbound', helper.replace('spawn(cmd,', 'spawn("node",'), False),
        ('unrelated-worker', unrelated, False),
        ('direct', "spawn('xdg-open', [url], {detached:true, stdio:'ignore'}).unref();\n", True),
        ('wrong-rundll', "spawn('rundll32', ['other.dll,Entry', url], {detached:true, stdio:'ignore'}).unref();\n", False),
    ):
        path = work / (name + '.js')
        path.write_text(source)
        cases.append((name, path, expected))
    for name in ('detached-browser-open-upgrade-controls.js', 'shell-true-comment-controls.js'):
        cases.append((name, ROOT / 'testdata/notable/controls' / name, True))
    original = (ROOT / 'testdata/notable/controls/shell-true-comment-controls.js').read_text()
    wrong_child = work / 'wrong-child.js'
    wrong_child.write_text(original.replace('child.unref();', 'another.unref();'))
    cases.append(('wrong-child', wrong_child, False))

    result = subprocess.run([CLEAVE, '--traits-dir', str(ROOT), '--format=json',
                             *(str(path) for _, path, _ in cases)], cwd=ROOT,
                            capture_output=True, text=True, check=True)
    reports = [json.loads(line)['files'][0] for line in result.stdout.split('\n') if line]
    found = {report['path']: {t['id'] for t in report.get('traits', [])} for report in reports}
    for name, path, expected in cases:
        openers = OPENERS & found[str(path)]
        if bool(openers) != expected:
            raise SystemExit(f'{name}: unexpected openers {sorted(openers)}')
        print(f'{name}: ok', flush=True)

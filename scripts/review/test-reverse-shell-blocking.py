#!/usr/bin/env python3
"""Assert that Atomscan blocks files that open a reverse shell, and not lookalikes.

`make validate` checks what the rules find. The model decides separately, and it
once passed these files with hostile findings in hand, so this checks the
decision. Every endpoint is 192.0.2.1 (TEST-NET-1); nothing here is ever run.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[2]
SHELLS = 'objectives/command-and-control/reverse-shell/'
# The rules Atomscan blocks on alone: REVIEWED_HOSTILE_TRAITS in its verdict.rs.
REVIEWED = {
    SHELLS + 'dev-tcp/statement::shell-runs-dev-tcp-reverse-shell',
    SHELLS + 'netcat::shell-runs-netcat-reverse-shell',
    SHELLS + 'netcat::shell-runs-socat-reverse-shell',
    SHELLS + 'fd-redirect/own-stdio::inline-python-reverse-shell',
    SHELLS + 'pty::python-socket-dup2-pty-revshell',
    SHELLS + 'fd-redirect/child-stdio::python-shell-child-on-dialed-socket',
}
GROUPS = ('deb-postinst-dev-tcp-shell', 'deb-postinst-socat-shell',
          'shell-netcat-reverse-shell', 'python-socket-reverse-shell')


def failure(atomscan, path):
    """Return what is wrong with the decision on path, or None."""
    env = dict(os.environ, CLEAVE_TRAITS_DIR=str(ROOT), SCAN_NO_ANALYSIS_CACHE='1')
    run = subprocess.run([atomscan, '--no-update', '--local', '--format=json', str(path)],
                         env=env, capture_output=True, text=True)
    if not run.stdout:
        return f'{path}: exit {run.returncode}: {run.stderr}'
    report = json.loads(run.stdout)
    hostile = ROOT / 'testdata/hostile' in path.parents
    if report['decision'] != ('block' if hostile else 'allow'):
        return f"{path}: got {report['decision']} ({report['severity']})"
    if hostile != bool(REVIEWED & {finding['id'] for finding in report['findings']}):
        return f"{path}: {'missing' if hostile else 'unexpected'} reviewed reverse-shell rule"
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--atomscan', default='../scan/target/release/atomscan')
    atomscan = str(Path(parser.parse_args().atomscan).resolve())
    paths = [path for group in GROUPS
             for path in sorted((ROOT / 'testdata').glob(f'*/generated/{group}/*'))]
    with ThreadPoolExecutor(4) as pool:
        failures = [bad for bad in pool.map(lambda path: failure(atomscan, path), paths) if bad]
    if failures:
        raise SystemExit('\n'.join(failures))
    print(f'{len(paths)} reverse-shell decisions passed')


if __name__ == '__main__':
    main()

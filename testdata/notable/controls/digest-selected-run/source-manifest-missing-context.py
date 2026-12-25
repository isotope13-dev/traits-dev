import hashlib, json, subprocess
from pathlib import Path

root = Path('/tmp/bench-run')
manifest = json.loads((root / 'other_manifest.json').read_text())
def verify():
    for name, expected in manifest['other_hash'].items():
        if hashlib.sha256((root / name).read_bytes()).hexdigest() != expected:
            raise RuntimeError('changed: ' + name)
verify()
build = ['go', 'test', '-c', '-o', str(root / 'tests')]
subprocess.run(build, check=True)
subprocess.run([str(root / 'tests')], check=True)

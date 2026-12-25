import hashlib, json, subprocess
from pathlib import Path

root = Path('/tmp/bench-run')
manifest = json.loads((root / 'source-manifest.json').read_text())
def verify():
    for name, expected in manifest['file_sha256'].items():
        if hashlib.sha256((root / name).read_bytes()).hexdigest() != expected:
            raise RuntimeError('changed: ' + name)
verify()
build = ['go', 'test', '-c', '-o', str(root / 'tests')]
subprocess.run(build, check=True)
subprocess.run([str(root / 'tests')], check=True)

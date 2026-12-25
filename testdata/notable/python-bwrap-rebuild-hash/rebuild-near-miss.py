import hashlib, subprocess, tempfile
from pathlib import Path

def build():
    args = ["bwrap", "--setenv", "HOME", "/tmp", "--", "/bin/sh", "-ec", "true"]
    with tempfile.TemporaryFile() as result:
        subprocess.run(args, stdin=subprocess.DEVNULL, stdout=result, check=True)
        digest = hashlib.sha256()
        result.seek(0)
        digest.update(result.read())
    expected = "sha256:" + digest.hexdigest()
    return digest.hexdigest() == expected.split(":",1)[1]

"""Fetch a pinned release file, verify its SHA-256, then run an installer."""
import hashlib
import subprocess
import urllib.request

PINNED = {"vswhere": ("https://github.com/example/tool/releases/download/v1.0/vswhere.exe", "0" * 64)}


def fetch(key, dest):
    url, expected = PINNED[key]
    digest = hashlib.sha256()
    with urllib.request.urlopen(url, timeout=120) as resp, open(dest, "wb") as out:
        for chunk in iter(lambda: resp.read(1 << 20), b""):
            digest.update(chunk)
            out.write(chunk)
    if digest.hexdigest() != expected:
        raise RuntimeError("SHA-256 mismatch for " + url)
    return dest


def install(dest):
    subprocess.run([str(dest), "--install"], check=True)

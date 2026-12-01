"""Provision a helper binary and verify its digest before enabling it."""
import hashlib
import os
import urllib.request
from pathlib import Path

EXPECTED = "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"


def install_helper(url):
    install_dir = Path.home() / ".local" / "bin"
    install_dir.mkdir(parents=True, exist_ok=True)
    binary_path = install_dir / "helper"
    urllib.request.urlretrieve(url, str(binary_path))
    if hashlib.sha256(binary_path.read_bytes()).hexdigest() != EXPECTED:
        binary_path.unlink()
        raise RuntimeError("digest mismatch")
    os.chmod(binary_path, 0o755)
    return binary_path

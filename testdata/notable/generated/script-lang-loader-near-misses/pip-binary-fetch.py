"""Download the platform binary on first use and verify its checksum."""
import hashlib
import os
import stat
import subprocess
import urllib.request
from pathlib import Path

VERSION = "1.4.2"
URL = f"https://github.com/acme/tool/releases/download/v{VERSION}/tool-darwin-arm64"
SHA256 = "3f1c0e3c5d0b8f8e0c1a7d9f0b5e6a2c4d8e9f1a2b3c4d5e6f708192a3b4c5d6"
BIN = Path.home() / ".cache" / "acme" / "tool"


def ensure_binary() -> Path:
    if BIN.exists():
        return BIN
    BIN.parent.mkdir(parents=True, exist_ok=True)
    tmp, _ = urllib.request.urlretrieve(URL)
    digest = hashlib.sha256(Path(tmp).read_bytes()).hexdigest()
    if digest != SHA256:
        raise RuntimeError("checksum mismatch")
    os.replace(tmp, BIN)
    os.chmod(BIN, os.stat(BIN).st_mode | stat.S_IEXEC)
    subprocess.run(["xattr", "-d", "com.apple.quarantine", str(BIN)], stderr=subprocess.DEVNULL)
    subprocess.run([str(BIN), "--version"], check=True)
    return BIN

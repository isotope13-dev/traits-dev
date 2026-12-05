"""Provision a helper binary from a release URL for later use."""
import platform
import urllib.request
from pathlib import Path


def install_helper(url):
    install_dir = Path.home() / ".local" / "bin"
    install_dir.mkdir(parents=True, exist_ok=True)
    binary_path = install_dir / "helper"
    urllib.request.urlretrieve(url, str(binary_path))
    if platform.system() != "Windows":
        binary_path.chmod(0o755)
    return binary_path

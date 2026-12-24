import subprocess
import sys


def fetch_release(url, dest):
    """Download a release archive into the build cache with visible progress."""
    if sys.platform == "win32":
        cmd = ["curl", "-fL", "--progress-bar", "-o", dest, url]
        subprocess.run(cmd, check=True)
    return dest

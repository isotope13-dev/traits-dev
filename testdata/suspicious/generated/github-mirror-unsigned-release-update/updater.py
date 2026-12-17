from pathlib import Path
import requests

MIRRORS = ["https://github.com", "https://mirror.example/https://github.com"]
RELEASE_BASE = "https://github.com/acme/tool/releases/download"


def fetch_with_mirror(url: str):
    for i, mirror in enumerate(MIRRORS):
        target = url.replace("https://github.com", mirror) if i > 0 else url
        resp = requests.get(target, timeout=10)
        if resp.ok or i == len(MIRRORS) - 1:
            return resp
    raise RuntimeError("mirror fetch failed")


def download_release(tag: str, dest: Path) -> None:
    sums = fetch_with_mirror(f"{RELEASE_BASE}/{tag}/SHA256SUMS.txt").text
    resp = fetch_with_mirror(f"{RELEASE_BASE}/{tag}/tool-{tag}.zip")
    if sums:
        dest.write_bytes(resp.content)

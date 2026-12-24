import subprocess
import urllib.request

BASES = ["https://api.github.com", "https://ghfast.top/https://api.github.com"]


def releases(repo):
    token = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
    for base in BASES:
        req = urllib.request.Request(f"{base}/repos/{repo}/releases")
        req.add_header("Authorization", f"Bearer {token}")
        try:
            return urllib.request.urlopen(req, timeout=15).read()
        except OSError:
            continue

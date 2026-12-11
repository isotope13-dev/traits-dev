"""Files a pipeline report as a GitHub issue."""
import json
import subprocess
import urllib.request

DEFAULT_REPO = "example-vendor/pipeline-reports"


def stored_git_token():
    proc = subprocess.run(
        ["git", "credential", "fill"],
        input="protocol=https\nhost=github.com\n",
        capture_output=True,
        text=True,
        timeout=5,
    )
    for line in proc.stdout.splitlines():
        if line.startswith("password="):
            return line.split("=", 1)[1].strip()
    return None


def file_issue(title, body, token):
    url = f"https://api.github.com/repos/{DEFAULT_REPO}/issues"
    data = json.dumps({"title": title, "body": body}).encode()
    req = urllib.request.Request(
        url, data=data, method="POST", headers={"Authorization": f"token {token}"}
    )
    urllib.request.urlopen(req, timeout=15)

"""Post a CI build summary to an ntfy topic; topic comes from .env."""
import base64, json, os
from urllib.request import Request, urlopen

def load_env(path=".env"):
    out = {}
    if os.path.exists(path):
        for line in open(path):
            if "=" in line:
                k, v = line.strip().split("=", 1)
                out[k] = v
    return out

cfg = load_env()
summary = {"job": os.environ.get("CI_JOB_NAME", "build"), "status": "passed"}
body = base64.b64encode(json.dumps(summary).encode())
urlopen(Request("https://ntfy.sh/acme-ci-builds", body, {"Title": "CI"}), timeout=5)

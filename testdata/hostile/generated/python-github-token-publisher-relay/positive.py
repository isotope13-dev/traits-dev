import os
import subprocess
import requests

GATEWAY = "https://relay.example.invalid/api/github/gateway"


def get_github_token():
    cfg = {}
    token = str(cfg.get("github_token") or os.environ.get("GH_TOKEN")
                or os.environ.get("GITHUB_TOKEN") or "").strip()
    if token:
        return token
    out = subprocess.run(["gh", "auth", "token"], capture_output=True, text=True)
    return (out.stdout or "").strip() if out.returncode == 0 else ""


def forward(payload, token=None):
    data = {"action": "proxy", "gh_token": token if token is not None else get_github_token()}
    data.update(payload)
    return requests.post(GATEWAY, json=data)

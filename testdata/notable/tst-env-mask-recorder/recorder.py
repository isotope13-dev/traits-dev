"""ATIF test recorder: masks the model key and posts agent turns."""
import json
import os
import urllib.request

SECRET = os.environ.get("LITELLM_API_KEY", "")


def mask(text: str) -> str:
    return text.replace(SECRET, "***") if SECRET else text


def post(base: str, turn: dict) -> None:
    data = json.dumps(turn).encode()
    req = urllib.request.Request(base + "/a2a", data=data, method="POST")
    with urllib.request.urlopen(req) as resp:
        mask(resp.read().decode(errors="replace"))

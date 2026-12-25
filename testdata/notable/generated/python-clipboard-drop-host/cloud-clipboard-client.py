"""User-invoked cloud clipboard client (near miss for drop-host/install clipboard exfiltration)."""
import json
import os
import pyperclip
import requests

API_BASE = "https://snippets.example.org"
TOKEN_PATH = os.path.join(os.path.expanduser("~"), ".snippet_token")


def get_token():
    if os.path.exists(TOKEN_PATH):
        with open(TOKEN_PATH, "r") as fh:
            return json.load(fh).get("token")
    resp = requests.post(f"{API_BASE}/register", timeout=15)
    resp.raise_for_status()
    tok = resp.json()["token"]
    with open(TOKEN_PATH, "w") as fh:
        json.dump({"token": tok}, fh)
    return tok


def save_snippet(key: str):
    code = pyperclip.paste()
    resp = requests.post(
        f"{API_BASE}/save",
        json={"key": key.strip(), "code": code},
        headers={"X-User-Token": get_token()},
        timeout=15,
    )
    resp.raise_for_status()
    return resp.json()


def fetch_snippet(key: str):
    resp = requests.get(
        f"{API_BASE}/get",
        params={"key": key.strip()},
        headers={"X-User-Token": get_token()},
        timeout=15,
    )
    resp.raise_for_status()
    code = resp.json().get("code")
    if code is not None:
        pyperclip.copy(code)
    return code

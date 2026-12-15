#!/usr/bin/env python3
"""Assign a TestFlight build to a beta group via the App Store Connect API.

Reads the Apple-issued key credentials from the environment, signs an ES256
JWT, and sends it as a Bearer authorization header. The JSON request bodies
carry only build/group IDs, never the key material.
"""
import base64
import json
import os
import subprocess
import urllib.request

API_BASE = "https://api.appstoreconnect.apple.com"
KEY_ID = os.environ.get("ASC_API_KEY_ID", "")
ISSUER_ID = os.environ.get("ASC_API_ISSUER_ID", "")
KEY_P8 = os.environ.get("ASC_API_KEY_P8_BASE64", "")


def _b64u(data: bytes) -> bytes:
    return base64.urlsafe_b64encode(data).rstrip(b"=")


def _token() -> str:
    header = {"alg": "ES256", "kid": KEY_ID, "typ": "JWT"}
    now = 1700000000
    payload = {"iss": ISSUER_ID, "iat": now, "exp": now + 600, "aud": "appstoreconnect-v1"}
    signing_input = _b64u(json.dumps(header).encode()) + b"." + _b64u(json.dumps(payload).encode())
    key_path = "/tmp/AuthKey.p8"
    with open(key_path, "wb") as fh:
        fh.write(base64.b64decode(KEY_P8))
    sig = subprocess.run(
        ["openssl", "dgst", "-sha256", "-sign", key_path],
        input=signing_input,
        capture_output=True,
        check=True,
    ).stdout
    return (signing_input + b"." + _b64u(sig)).decode()


def _request(method: str, path: str, body=None):
    data = json.dumps(body).encode() if body else None
    req = urllib.request.Request(API_BASE + path, method=method, data=data)
    req.add_header("Authorization", "Bearer " + _token())
    req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.status


def main() -> None:
    _request("POST", "/v1/betaGroups/groups/relationships/builds",
             {"data": [{"type": "builds", "id": "12345"}]})


if __name__ == "__main__":
    main()

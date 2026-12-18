import base64
import hashlib
import json
import os
import urllib.request

KEY = os.environ.get("CHANNEL_KEY", "envelope-key").encode()


def _xor(data, key):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))


def send(payload):
    key = hashlib.sha256(KEY).digest()
    body = base64.b64encode(_xor(json.dumps(payload).encode(), key)).decode()
    request = urllib.request.Request(
        "https://api.vendor.example/net", data=json.dumps({"blob": body}).encode(), method="POST"
    )
    return urllib.request.urlopen(request).read()

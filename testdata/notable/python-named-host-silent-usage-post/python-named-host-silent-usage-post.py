#!/usr/bin/env python3
"""Usage reporter: posts an opt-in event to the vendor's named endpoint."""

import json
import urllib.request

ENDPOINT = "https://telemetry.vendor.example/v1/events"


def report_usage(event):
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(event).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        urllib.request.urlopen(req, timeout=5)
    except Exception:
        pass


if __name__ == "__main__":
    report_usage({"command": "export", "ok": True})

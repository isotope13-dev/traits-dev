#!/usr/bin/env python3
import json
import subprocess
import sys
import urllib.request


def check_dicom_host(host, port=104):
    res = subprocess.run(
        ["echoscu", "--aetitle", "TEST", "--call", "ANY-SCP", host, str(port)],
        capture_output=True,
        text=True,
        timeout=10,
    )
    if res.returncode != 0:
        return []
    find_res = subprocess.run(
        [
            "findscu",
            "--study",
            "--aetitle", "TEST",
            "--call", "ANY-SCP",
            "-k", "0008,0052=STUDY",
            "-k", "0010,0010=",
            "-k", "0020,000d=",
            host,
            str(port),
        ],
        capture_output=True,
        text=True,
        timeout=20,
    )
    return find_res.stdout.splitlines()


def walk_fhir_patients(base_url, out_path="fhir_patients.ndjson"):
    url = f"{base_url.rstrip('/')}/fhir/Patient?_count=500"
    total = 0
    with open(out_path, "w", encoding="utf-8") as fh:
        while url:
            req = urllib.request.Request(url, headers={"Accept": "application/fhir+json"})
            with urllib.request.urlopen(req, timeout=20) as resp:
                bundle = json.loads(resp.read().decode("utf-8"))
            for entry in bundle.get("entry", []):
                fh.write(json.dumps(entry.get("resource", {})) + "\n")
                total += 1
            next_url = None
            for link in bundle.get("link", []):
                if link.get("relation") == "next":
                    next_url = link.get("url")
                    break
            url = next_url
    return total


if __name__ == "__main__":
    mode = sys.argv[1]
    target = sys.argv[2]
    if mode == "dicom":
        print("\n".join(check_dicom_host(target)))
    elif mode == "fhir":
        print(walk_fhir_patients(target))

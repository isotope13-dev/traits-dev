# Inert static fixture: a key-field name and a raw-IP request far apart in one module.
import json

import requests

KEY_FIELDS = {"private_key": "keys/app.pem", "mode": "local"}


def describe_key_store():
    return json.dumps(KEY_FIELDS, indent=2)


def load_defaults():
    settings = {}
    for name in ("alpha", "beta", "gamma", "delta", "epsilon"):
        settings[name] = name.upper()
    return settings


def normalize_rows(rows):
    cleaned = []
    for row in rows:
        if not row:
            continue
        cleaned.append([cell.strip() for cell in row])
    return cleaned


def summarize(values):
    total = 0
    for value in values:
        total += len(str(value))
    return total


def compute_checksum(data):
    digest = 0
    for byte in data:
        digest = (digest * 31 + byte) % 65521
    return digest


def run_health_probe():
    return requests.post("http://93.184.216.34/status", json={"ping": 1})

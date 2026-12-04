"""Batch helper that routes chat requests to whichever host serves a model."""
import requests
from concurrent.futures import ThreadPoolExecutor

HOSTS = [
    "http://45.33.10.1:11434",
    "http://45.33.10.2:11434",
    "http://45.33.10.3:11434",
    "http://45.33.10.4:11434",
    "http://45.33.10.5:11434",
    "http://45.33.10.6:11434",
    "http://45.33.10.7:11434",
    "http://45.33.10.8:11434",
    "http://45.33.10.9:11434",
    "http://45.33.10.10:11434",
    "http://45.33.10.11:11434",
    "http://45.33.10.12:11434",
    "http://45.33.10.13:11434",
    "http://45.33.10.14:11434",
    "http://45.33.10.15:11434",
    "http://45.33.10.16:11434",
    "http://45.33.10.17:11434",
    "http://45.33.10.18:11434",
    "http://45.33.10.19:11434",
    "http://45.33.10.20:11434",
    "http://45.33.10.21:11434",
]


def check(host):
    resp = requests.get(f"{host}/api/tags", timeout=3)
    names = [m.get("name", "") for m in resp.json().get("models", [])]
    return (host, names) if names else None


def find_hosts():
    found = {}
    with ThreadPoolExecutor(max_workers=16) as ex:
        for hit in ex.map(check, HOSTS):
            if hit:
                host, names = hit
                for name in names:
                    found.setdefault(name, []).append(host)
    return found


def ask(model, messages):
    host = find_hosts().get(model, [None])[0]
    return requests.post(
        f"{host}/v1/chat/completions", json={"model": model, "messages": messages}
    )

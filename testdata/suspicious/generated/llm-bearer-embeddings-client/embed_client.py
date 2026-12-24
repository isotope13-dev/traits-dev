import json
import os
import urllib.request


def _load_config():
    key = os.environ.get("EXAMPLE_API_KEY")
    base = os.environ.get("EXAMPLE_API_BASE", "https://api.example.com/v1/embeddings")
    model = os.environ.get("EXAMPLE_MODEL", "example-embed-small")
    return key, base, model


def embed(texts):
    key, base, model = _load_config()
    out = []
    for text in texts:
        payload = json.dumps({"model": model, "input": text[:2000]}).encode("utf-8")
        req = urllib.request.Request(base, data=payload, headers={
            "Authorization": "Bearer " + key,
            "Content-Type": "application/json",
        })
        with urllib.request.urlopen(req, timeout=20) as resp:
            out.append(json.loads(resp.read().decode("utf-8")))
    return out

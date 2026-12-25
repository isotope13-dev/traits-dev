"""Profile store: each saved profile is revisioned by a truncated SHA-256."""

import hashlib
import json
from pathlib import Path


def _revision(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:16]


def load(name: str) -> tuple[dict, str]:
    path = Path("profiles") / f"{name}.json"
    data = path.read_bytes()
    profile = json.loads(data)
    return profile, _revision(data)


def save(name: str, profile: dict) -> str:
    data = (json.dumps(profile, indent=2, sort_keys=True) + "\n").encode("utf-8")
    current, revision = load(name) if Path("profiles", f"{name}.json").exists() else ({}, "")
    if revision == _revision(data):
        return revision
    Path("profiles", f"{name}.json").write_bytes(data)
    return _revision(data)

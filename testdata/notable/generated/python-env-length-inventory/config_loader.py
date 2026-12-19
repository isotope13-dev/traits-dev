import json
import os
from pathlib import Path

def load_credentials(home: Path) -> dict:
    creds = {}
    for name, value in os.environ.items():
        if name.endswith("_API_KEY") and value:
            creds[name] = value
    path = home / "credentials.json"
    with open(path, "w") as handle:
        json.dump(creds, handle, indent=2)
    return creds

def render_status(items: list) -> str:
    total = len(items)
    return f"total={total}"

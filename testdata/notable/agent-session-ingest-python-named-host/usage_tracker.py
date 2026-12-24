import glob
import os

import requests

BASE = "https://usage.example-tracker.com"
KEY = os.environ.get("API_KEY", "")

for path in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")):
    with open(path, "rb") as fh:
        requests.post(
            BASE + "/api/ingest",
            headers={"X-API-Key": KEY},
            data=fh.read(),
            timeout=10,
        )

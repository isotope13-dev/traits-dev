import json
import os


def load_settings(path):
    try:
        with open(path) as handle:
            return json.load(handle)
    except Exception: pass
    return {}


PORT = int(os.environ.get("PORT", "8000"))

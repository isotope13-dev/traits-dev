import json
import urllib.request


def latest_version():
    try:
        with urllib.request.urlopen("https://pypi.org/pypi/example/json", timeout=5) as response:
            return json.loads(response.read().decode("utf-8"))["info"]["version"]
    except Exception:
        return None


print(latest_version() or "unknown")

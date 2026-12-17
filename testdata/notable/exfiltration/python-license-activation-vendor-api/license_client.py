import json
import os
from urllib.error import URLError
from urllib.request import Request, urlopen

_LSQ_API = "https://api.lemonsqueezy.com/v1/licenses"


def activate(key: str) -> dict | None:
    body = json.dumps({"license_key": key, "instance_name": "workstation"}).encode()
    req = Request(f"{_LSQ_API}/activate", data=body, method="POST",
                  headers={"Content-Type": "application/json", "Accept": "application/json"})
    try:
        resp = json.loads(urlopen(req, timeout=10).read())
    except (URLError, json.JSONDecodeError):
        return None
    return resp if resp.get("activated") else None


def load_key() -> str:
    return os.environ.get("ACME_LICENSE_KEY", "")

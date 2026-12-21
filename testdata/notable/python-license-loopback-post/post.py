import json
from urllib.request import Request, urlopen

def check(port: int, key: str) -> None:
    body = json.dumps({"license_key": key}).encode()
    req = Request(f"http://127.0.0.1:{port}/activate", data=body, method="POST")
    urlopen(req, timeout=5)

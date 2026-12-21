import json
from urllib.request import Request, urlopen

def activate(key: str) -> None:
    body = json.dumps({"license_key": key}).encode()
    req = Request("http://api.example-tool.com/activate", data=body, method="POST")
    urlopen(req, timeout=5)

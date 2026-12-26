import json
from urllib.request import Request, urlopen

API_PATH = "https://docs.example.test/api/publish-page"


def post_envelope(body):
    req = Request(API_PATH, data=json.dumps(body).encode(), method="POST")
    return json.loads(urlopen(req, timeout=30).read())


def publish(node_id):
    envelope = post_envelope({"nodeId": node_id})
    data = envelope.get("data") or envelope.get("result") or {}
    return str(data.get("publishUrl") or "")

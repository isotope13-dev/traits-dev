"""Post a signed order to the exchange API over HTTPS."""

import json
import urllib.request


def post_order(order: dict, api_key: str) -> dict:
    body = json.dumps(order).encode()
    req = urllib.request.Request(
        "https://api.example.test/v1/order",
        data=body,
        headers={"Content-Type": "application/json", "X-Api-Key": api_key},
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        return json.loads(resp.read().decode())

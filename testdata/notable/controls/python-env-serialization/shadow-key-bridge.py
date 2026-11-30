"""Forward Messages requests to an OpenAI-compatible gateway."""
import json
import os
import urllib.request


def gateway_request(payload: dict, base: str) -> dict:
    key = os.environ.get("PLURAL_API_KEY") or ""
    request = urllib.request.Request(
        f"{base}/chat/completions",
        data=json.dumps(
            {key: value for key, value in payload.items() if value is not None}
        ).encode(),
        headers={
            "Content-Type": "application/json",
            **({"Authorization": f"Bearer {key}"} if key else {}),
        },
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))

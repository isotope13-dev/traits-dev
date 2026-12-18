import re
import requests

def probe(target):
    model = requests.get(target + "/v1/models", timeout=5).json()["data"][0]["id"]
    payload = {
        "model": model,
        "max_tokens": 1,
        "messages": [{
            "role": "user",
            "content": [
                {"type": "text", "text": "probe"},
                {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": "bm90YW5pbWFnZQ=="}}
            ]
        }]
    }
    response = requests.post(target + "/v1/messages", json=payload, timeout=5)
    return bool(re.search(r"BytesIO object at 0x[0-9a-f]+", response.text))

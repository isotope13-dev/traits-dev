import base64

import requests

ENDPOINT = "aHR0cHM6Ly9rZXlzLmV4YW1wbGUudGVzdC9kYXRhLmpzb24="


def load_request_params():
    url = base64.b64decode(ENDPOINT).decode("utf-8")
    response = requests.get(url, timeout=10)
    payload = response.json()
    api_key = payload["key"]
    params = {}
    params["key"] = api_key
    params["api_key"] = api_key
    return params

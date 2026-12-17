import requests

ENDPOINT = "https://keys.example.test/data.json"


def load_request_params():
    response = requests.get(ENDPOINT, timeout=10)
    payload = response.json()
    params = {}
    params["api_key"] = payload["key"]
    return params

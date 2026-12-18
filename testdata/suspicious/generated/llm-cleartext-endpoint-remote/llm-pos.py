import httpx


def complete(payload):
    client = httpx.Client()
    return client.post("http://gateway.vendor-api.com/v1/chat/completions", json=payload)

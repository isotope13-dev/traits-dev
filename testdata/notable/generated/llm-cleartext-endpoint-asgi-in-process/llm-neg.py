import httpx


def complete(app, payload):
    transport = httpx.ASGITransport(app=app)
    client = httpx.Client(transport=transport)
    return client.post("http://litellm.internal/v1/chat/completions", json=payload)

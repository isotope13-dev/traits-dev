import requests

def health(target):
    # This client sends only text to the messages endpoint, no image probe or leak check.
    response = requests.post(target + "/v1/messages", json={
        "model": "demo",
        "max_tokens": 1,
        "messages": [{"role": "user", "content": [{"type": "text", "text": "hello"}]}]
    }, timeout=5)
    return "BytesIO object at 0x" in response.text

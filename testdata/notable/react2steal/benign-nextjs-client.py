import requests


def call_server_action(url, body):
    headers = {
        "Next-Action": "7f1234567890abcdef",
        "Content-Type": "multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW",
    }
    return requests.post(url, headers=headers, data=body, timeout=15)

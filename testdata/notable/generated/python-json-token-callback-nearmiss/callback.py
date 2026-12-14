import json, urllib.request

def report(callback_url, tok):
    body = json.dumps({"token": tok}).encode()
    urllib.request.urlopen(urllib.request.Request(callback_url, data=body, method="POST"))

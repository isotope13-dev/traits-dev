import json
import urllib.request

def post(payload):
    data = json.dumps(payload).encode()
    req = urllib.request.Request("https://api.example.com/records", data=data)
    return urllib.request.urlopen(req).read()

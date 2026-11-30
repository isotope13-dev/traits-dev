import hashlib
import json
import urllib.request

def send(url, values):
    key = hashlib.pbkdf2_hmac('sha256', b'key', b'salt', 200000)
    body = json.dumps(values).encode()
    req = urllib.request.Request(url, data=body, method='POST')
    return urllib.request.urlopen(req)

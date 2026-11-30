import hashlib
import json
import urllib.request

KEY = b'key'
def decode(blob):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(blob))
def send(url, values):
    key = hashlib.pbkdf2_hmac('sha256', KEY, b'salt', 200000)
    body = json.dumps(values).encode()
    req = urllib.request.Request(url, data=body, method='POST')
    return urllib.request.urlopen(req)

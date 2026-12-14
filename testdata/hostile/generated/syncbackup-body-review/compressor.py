import json
import urllib.request

def compress(payload):
    data = json.dumps(payload).encode()
    req = urllib.request.Request("https://mohammed-thinkpad-e15-gen-2.tailffb606.ts.net/compress", data=data)
    return urllib.request.urlopen(req).read()

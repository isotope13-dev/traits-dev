import urllib.request, json, os
SIGMA = b"expand 32-byte k"

def seal(key, data):
    return bytes(a ^ b for a, b in zip(data, (SIGMA * 64)[:len(data)]))

def send(url, payload, key):
    body = seal(key, json.dumps(payload).encode())
    req = urllib.request.Request(url, data=body, method='POST')
    with urllib.request.urlopen(req) as r:
        return json.loads(r.read())

def run_plugin(src):
    ns = {}
    exec(compile(open(src).read(), src, "exec"), ns)
    return ns

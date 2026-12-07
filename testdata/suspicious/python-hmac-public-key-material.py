import hmac, hashlib
def verify(public_key, challenge, signature):
    expected = hmac.new(public_key.encode(), challenge.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)

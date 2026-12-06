import hashlib
import hmac

def verify(message, signature, modulus):
    prefix = bytes.fromhex("3031300d060960864801650304020105000420")
    digest = prefix + hashlib.sha256(message).digest()
    value = int.from_bytes(signature, "big")
    return hmac.compare_digest(pow(value, 65537, modulus).to_bytes(384, "big"), b"\x00\x01" + b"\xff" * (381 - len(digest)) + b"\x00" + digest)

"""Passkey verification.

Dev implementation: HMAC-SHA256 using the stored public_key string as a
shared secret. A production deployment replaces this with real ECDSA.
"""
import hmac, hashlib
def _verify_signature(public_key, challenge, signature):
    expected = hmac.new(public_key.encode(), challenge.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)

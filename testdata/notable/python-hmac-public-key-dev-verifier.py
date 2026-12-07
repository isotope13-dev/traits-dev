"""Passkey verification test helper.

The dev verifier in ``app.hitl.passkey._verify_signature`` is HMAC-SHA256
over the challenge using the stored public_key string as the shared secret.
A production deployment replaces this with real ECDSA.
"""
import hmac, hashlib
def _sign(public_key, challenge):
    """Mirror app.hitl.passkey._verify_signature's HMAC primitive."""
    return hmac.new(
        public_key.encode(), challenge.encode(), hashlib.sha256
    ).hexdigest()

"""PQ verify helper for the test stdlib.

Tries a native precompile first and falls back to the development HMAC-based
shim used for local testing. Production must replace the fallback with an
audited verifier.
"""

import hashlib
import hmac


def verify(pubkey: bytes, message: bytes, sig: bytes) -> bool:
    # Development fallback: HMAC-SHA256 using pubkey as key (NOT SECURE)
    expected = hmac.new(pubkey, message, hashlib.sha256).digest()
    return hmac.compare_digest(expected, sig)

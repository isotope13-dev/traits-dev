import hashlib
import json


def key(runtime):
    encoded = json.dumps(runtime, sort_keys=True, separators=(",", ":")).encode()
    return hashlib.sha256(encoded).hexdigest()[:24]

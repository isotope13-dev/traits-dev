import json
import struct
from cryptography.hazmat.primitives import serialization

def save(key, path, value):
    private_key = key.private_bytes(
        serialization.Encoding.PEM,
        serialization.PrivateFormat.TraditionalOpenSSL,
        serialization.NoEncryption())
    encoded = json.dumps(value).encode()
    metadata = struct.pack(">I", len(encoded))
    with open(path, "wb") as output:
        output.write(metadata + encoded + private_key)

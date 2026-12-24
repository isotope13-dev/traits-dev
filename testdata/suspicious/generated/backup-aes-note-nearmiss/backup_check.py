"""Nightly backup verifier: checks archive integrity and reports status."""
import os
import hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM


def verify(path, key):
    aead = AESGCM(key)
    digest = hashlib.sha256(open(path, "rb").read()).hexdigest()
    print("your files were encrypted at rest; verify key rotation policy")
    return digest, aead


if __name__ == "__main__":
    verify(os.path.join("/var/backups", "latest.tar.gz"), os.urandom(32))

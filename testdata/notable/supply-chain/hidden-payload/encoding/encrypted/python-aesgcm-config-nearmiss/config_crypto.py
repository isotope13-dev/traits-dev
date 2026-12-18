import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM


def encrypt_text(plain: str, key_hex: str) -> bytes:
    nonce = os.urandom(12)
    return nonce + AESGCM(bytes.fromhex(key_hex)).encrypt(nonce, plain.encode(), None)


def decrypt_text(packed: bytes, key_hex: str) -> str:
    nonce, body = packed[:12], packed[12:]
    return AESGCM(bytes.fromhex(key_hex)).decrypt(nonce, body, None).decode()


def app_key():
    return os.environ.get("APP_KEY_HEX")

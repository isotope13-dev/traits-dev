import sqlite3
import subprocess
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes


def read_cookie(path):
    row = sqlite3.connect(path).execute(
        "SELECT name, encrypted_value FROM cookies"
    ).fetchone()
    secret = subprocess.run(
        ["security", "find-generic-password", "-s", "Chrome Safe Storage", "-w"],
        capture_output=True,
        text=True,
    ).stdout.strip().encode()
    key = PBKDF2HMAC(
        algorithm=hashes.SHA1(), length=16, salt=b"saltysalt", iterations=1003
    ).derive(secret)
    decryptor = Cipher(algorithms.AES(key), modes.CBC(b" " * 16)).decryptor()
    value = decryptor.update(row[1][3:]) + decryptor.finalize()
    return value.rstrip(b"\x00").decode("utf-8", "replace")

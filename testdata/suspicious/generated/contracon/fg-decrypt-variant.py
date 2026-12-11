import base64
import re
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

KEY_LEGACY = b"Mary had a littl"


def crack(config: str) -> None:
    key = KEY_LEGACY
    for entry in re.finditer(r"set (?:password|passwd) ENC (\S+)", config):
        raw = base64.b64decode(entry.group(1))
        iv = raw[:4] + bytes(12)
        decryptor = Cipher(algorithms.AES(key), modes.CBC(iv)).decryptor()
        plain = decryptor.update(raw[4:]) + decryptor.finalize()
        print(plain.split(b"\0")[0])
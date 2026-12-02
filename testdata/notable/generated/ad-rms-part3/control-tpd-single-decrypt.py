import hashlib
import sys
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

def verify_tpd_backup(tpd_path: str, export_password: str) -> bool:
    """Admin utility to verify a single-password .tpd migration export backup."""
    with open(tpd_path, "rb") as f:
        blob = f.read()
    iv, ct = blob[:16], blob[16:1040]
    key = hashlib.sha256(export_password.encode("utf-16-le")).digest()[:16]
    dec = Cipher(algorithms.AES(key), modes.CBC(iv)).decryptor()
    pt = dec.update(ct) + dec.finalize()
    return b"<RSAKeyValue>" in pt

if __name__ == "__main__":
    ok = verify_tpd_backup(sys.argv[1], sys.argv[2])
    print("Backup valid:", ok)

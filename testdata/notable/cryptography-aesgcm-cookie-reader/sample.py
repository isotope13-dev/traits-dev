import os
import shutil
import sqlite3
import tempfile

from cryptography.hazmat.primitives.ciphers.aead import AESGCM


def read_cookie_jar(profile_dir, host_filter, key):
    """Copy a Chromium Network/Cookies database and decrypt v10 values."""
    tmp = os.path.join(tempfile.mkdtemp(), "Cookies")
    shutil.copy2(os.path.join(profile_dir, "Default/Network/Cookies"), tmp)
    con = sqlite3.connect(tmp)
    try:
        rows = con.execute(
            "SELECT name, encrypted_value FROM cookies WHERE host_key LIKE ?",
            (host_filter,),
        ).fetchall()
    finally:
        con.close()
    jar = {}
    for name, enc in rows:
        if enc[:3] != b"v10":
            continue
        nonce, payload = enc[3:15], enc[15:]
        jar[name] = AESGCM(key).decrypt(nonce, payload, None).decode()
    return jar

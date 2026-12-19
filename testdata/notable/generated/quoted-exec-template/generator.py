"""Generate an obfuscated copy of a package."""
import base64
import os
import zlib

_TEMPLATE = '''import base64, zlib
_K = bytes.fromhex("{key_hex}")
_DATA = "{data_b64}"
_raw = base64.b64decode(_DATA)
_dec = bytes(b ^ _K[i % len(_K)] for i, b in enumerate(_raw))
_src = zlib.decompress(_dec)
exec(compile(_src, "{relpath}", "exec"), globals())
'''

def wrap(src):
    key = os.urandom(16)
    data = base64.b64encode(bytes(b ^ key[i % len(key)] for i, b in enumerate(zlib.compress(src)))).decode()
    return _TEMPLATE.format(key_hex=key.hex(), data_b64=data, relpath="pkg.py")

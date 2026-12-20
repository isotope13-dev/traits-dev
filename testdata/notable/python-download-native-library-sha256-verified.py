import ctypes
import hashlib
import os
import urllib.request

URL = "https://releases.example.com/native/libexample-linux-x64.so"
LIB = os.path.join(os.path.dirname(__file__), "libexample.so")
PINNED = "0" * 64

tmp, _ = urllib.request.urlretrieve(URL)
with open(tmp, "rb") as fh:
    if hashlib.sha256(fh.read()).hexdigest() != PINNED:
        raise SystemExit("digest mismatch")
urllib.request.urlretrieve(URL, LIB)
_lib = ctypes.CDLL(LIB)

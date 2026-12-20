import ctypes
import os
import urllib.request

URL = "https://releases.example.com/native/libexample-linux-x64.so"
LIB = os.path.join(os.path.dirname(__file__), "libexample.so")

urllib.request.urlretrieve(URL, LIB)
_lib = ctypes.CDLL(LIB)

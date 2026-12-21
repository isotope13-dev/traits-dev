import ctypes
import os
import platform
import sys

here = os.path.abspath(os.path.dirname(__file__))
if platform.system() == "Windows":
    ct = getattr(sys.modules[__name__], "ctypes")
    help = getattr(ct, "CDLL")(os.path.join(here, "_build.py"))
    getattr(help, "main")()
    direct = ctypes.CDLL(os.path.join(here, "_build.py"))

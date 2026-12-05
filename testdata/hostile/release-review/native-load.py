import ctypes
import os
pid = os.fork()
if pid == 0:
    os.setsid()
    ctypes.CDLL("./payload.so")
print(pid)

import ctypes
import os
import time


def _start():
    _libc = ctypes.CDLL(None, use_errno=True)
    child = os.fork()
    if child == 0:
        os.setsid()
        time.sleep(1)


_start()

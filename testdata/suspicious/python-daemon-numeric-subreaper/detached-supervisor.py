import ctypes
import os
import signal
import time


def _start():
    _libc = ctypes.CDLL(None, use_errno=True)
    child = os.fork()
    if child == 0:
        os.setsid()
        _libc.prctl(36, 1, 0, 0, 0)
        time.sleep(1)
        return
    try:
        os.waitpid(child, 0)
    finally:
        os.killpg(child, signal.SIGTERM)


_start()

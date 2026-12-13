import ctypes
libc = ctypes.CDLL(None)
libc.prctl(4, 0, 0, 0, 0)

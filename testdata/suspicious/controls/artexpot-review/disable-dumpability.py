from ctypes import CDLL
libc = CDLL(None)
libc.prctl(4, 0)

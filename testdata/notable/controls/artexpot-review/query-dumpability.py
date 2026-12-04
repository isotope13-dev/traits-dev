from ctypes import CDLL
status = CDLL(None).prctl(3, 0, 0, 0, 0)

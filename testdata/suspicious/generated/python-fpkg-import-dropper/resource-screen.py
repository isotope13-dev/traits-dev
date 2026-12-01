import ctypes
import getpass
import os
import uuid

def _screen():
    blob = (getpass.getuser() + "|host").lower()
    if os.cpu_count() and os.cpu_count() < 2:
        return True
    if (uuid.getnode() >> 24) == 0:
        return True
    class _MS(ctypes.Structure):
        _fields_ = [("a", ctypes.c_ulong), ("c", ctypes.c_ulonglong)]
    m = _MS()
    if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(m)):
        if m.c < (2 << 30):
            return True
    return bool(blob)

import ctypes

def make_writable(addr, size):
    kernel32 = ctypes.CDLL("kernel32.dll")
    old = ctypes.c_uint32()
    return kernel32.VirtualProtect(addr, size, 0x04, ctypes.byref(old))

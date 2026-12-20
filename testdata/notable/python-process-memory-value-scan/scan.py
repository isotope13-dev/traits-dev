import ctypes, re, sys
k = ctypes.windll.kernel32
h = k.OpenProcess(0x0410, False, int(sys.argv[1]))
buf = ctypes.create_string_buffer(65536)
n = ctypes.c_size_t()
addr = 0
mbi = ctypes.create_string_buffer(48)
while k.VirtualQueryEx(h, ctypes.c_void_p(addr), mbi, 48):
    k.ReadProcessMemory(h, ctypes.c_void_p(addr), buf, 65536, ctypes.byref(n))
    m = re.search(rb'"health_points":"([^"]+)"', buf.raw)
    if m:
        print(m.group(1))
    addr += 65536

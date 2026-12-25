import ctypes

ntdll = ctypes.WinDLL('ntdll')
THREAD_HIDE_FROM_DEBUGGER = 17
nt_set_info = ntdll.NtSetInformationThread
nt_set_info(0, THREAD_HIDE_FROM_DEBUGGER, None, 0)

import ctypes
from ctypes import wintypes

advapi = ctypes.WinDLL('advapi32', use_last_error=True)
kernel = ctypes.WinDLL('kernel32', use_last_error=True)
wtsapi = ctypes.WinDLL('wtsapi32', use_last_error=True)


def launch_in_session(session_id, command_line):
    token = wintypes.HANDLE()
    if not wtsapi.WTSQueryUserToken(session_id, ctypes.byref(token)):
        return False
    primary = wintypes.HANDLE()
    advapi.DuplicateTokenEx(token, 0x02000000, None, 2, 1, ctypes.byref(primary))
    info = ctypes.create_unicode_buffer(command_line)
    return bool(advapi.CreateProcessAsUserW(primary, None, info, None, None, False, 0, None, None, None, None))

import ctypes
from ctypes import wintypes

wtsapi = ctypes.WinDLL('wtsapi32', use_last_error=True)


def session_has_user(session_id):
    # Reads whether a user is signed in; never duplicates or launches a token.
    token = wintypes.HANDLE()
    ok = wtsapi.WTSQueryUserToken(session_id, ctypes.byref(token))
    if ok:
        ctypes.WinDLL('kernel32').CloseHandle(token)
    return bool(ok)

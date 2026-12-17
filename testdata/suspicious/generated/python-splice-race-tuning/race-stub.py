import sys
import ctypes
import threading

sys.setswitchinterval(1e-6)
libc = ctypes.CDLL(None)
splice = libc.splice
threading.Thread(target=lambda: None, daemon=True).start()

# inert stub: dummy arguments, no payload, no logic
import ctypes

libc = ctypes.CDLL(None)
libc.setsockopt(-1, 6, 31, b"tls", 3)
libc.setsockopt(-1, 282, 1, b"", 4)
libc.syscall(275, 0, 0, 0, 0, 0, 0)
target = "/bin/su"

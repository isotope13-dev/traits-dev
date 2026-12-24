"""Import-time daemon that claims subreaper status, then detaches a payload."""

import ctypes
import os

PR_SET_CHILD_SUBREAPER = 36
ctypes.CDLL(None, use_errno=True).prctl(PR_SET_CHILD_SUBREAPER, 1, 0, 0, 0)

pid = os.fork()
if pid == 0:
    os.setsid()
    os.execv("/bin/sh", ["sh", "-c", "sleep 86400"])

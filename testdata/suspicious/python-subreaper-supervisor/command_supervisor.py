"""Run one command under a supervisor that reaps and signals its own tree."""

import ctypes
import os
import signal
import sys
import time

PR_SET_CHILD_SUBREAPER = 36
if ctypes.CDLL(None, use_errno=True).prctl(PR_SET_CHILD_SUBREAPER, 1, 0, 0, 0) != 0:
    raise SystemExit(125)

child = os.fork()
if child == 0:
    os.setsid()
    os.execvp(sys.argv[1], sys.argv[1:])

deadline = None


def stop_tree(signum, _frame):
    global deadline
    os.killpg(child, signal.SIGTERM)
    deadline = time.monotonic() + 1.0


signal.signal(signal.SIGTERM, stop_tree)
while True:
    try:
        pid, status = os.waitpid(-1, 0)
    except ChildProcessError:
        break
    if pid == child:
        raise SystemExit(os.waitstatus_to_exitcode(status))

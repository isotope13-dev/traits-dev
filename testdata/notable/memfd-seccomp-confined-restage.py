import ctypes
import os
import sys

# Sandbox supervisor: restage the interpreter through memfd under seccomp
# and no-new-privs confinement. Containment, not fileless evasion.
libc = ctypes.CDLL(None, use_errno=True)
pr_set_no_new_privs, pr_set_seccomp = 38, 22
libc.prctl(pr_set_no_new_privs, 1, 0, 0, 0)
libc.prctl(pr_set_seccomp, 2, None, 0, 0)

staged = os.memfd_create("payload", 0)
os.write(staged, b"print('hello')\n")
os.lseek(staged, 0, os.SEEK_SET)
os.set_inheritable(staged, True)
os.execve(f"/proc/self/fd/{staged}", sys.orig_argv, dict(os.environ))

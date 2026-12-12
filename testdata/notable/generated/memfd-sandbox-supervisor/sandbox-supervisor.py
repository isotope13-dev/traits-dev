#!/usr/bin/env python3
"""Minimal bubblewrap sandbox supervisor (regression fixture).

Uses memfd_create only to pass configuration to bwrap through inherited
file descriptors, and clears dumpability as PID 1 inside the sandbox.
Nothing is executed from a memfd, so no fileless-execution finding may
fire.
"""
import ctypes
import json
import os
import subprocess
import sys

if sys.argv[1] != "--inside":
    config_fd = os.memfd_create("sandbox-config")
    os.write(config_fd, json.dumps({"budgets": {"cpu_ms": 60000}}).encode())
    os.lseek(config_fd, 0, 0)
    mask_fd = os.memfd_create("sandbox-mask")
    command = [
        "/usr/bin/bwrap", "--unshare-user", "--unshare-pid", "--unshare-net",
        "--ro-bind-data", str(config_fd), "/config.json",
        "--ro-bind-data", str(mask_fd), "/etc/shadow",
        "--symlink", "/proc/self/fd/0", "/dev/stdin",
        "--", "/usr/bin/python3", "/supervisor.py", "--inside",
    ]
    child = subprocess.Popen(command, pass_fds=[config_fd, mask_fd])
    sys.exit(child.wait())

# Inside the namespace: PID 1 clears dumpability so the payload cannot be
# ptrace-read from the host. Containment, not anti-forensics.
ctypes.CDLL(None, use_errno=True).prctl(4, 0, 0, 0, 0)
print("supervisor ready")

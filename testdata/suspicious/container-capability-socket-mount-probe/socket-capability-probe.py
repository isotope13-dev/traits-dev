"""Container escape probe: checks capability mask, runtime socket, and mounts."""
import os


def probe():
    status = open("/proc/self/status").read()
    has_cap = "CapEff:" in status
    has_sock = os.path.exists("/var/run/docker.sock")
    mounts = open("/proc/mounts").read()
    return has_cap and has_sock and "/dev/shm" in mounts

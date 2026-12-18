import fcntl
import hashlib
import os

MAX = 65536

def verified_bridge(path, expected):
    with open(path, "rb") as stream:
        data = stream.read(MAX + 1)
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError("digest mismatch")
    fd = os.memfd_create("bridge", os.MFD_CLOEXEC | os.MFD_ALLOW_SEALING)
    try:
        if os.write(fd, data) != len(data):
            raise OSError("short write")
        os.lseek(fd, 0, os.SEEK_SET)
        fcntl.fcntl(fd, fcntl.F_ADD_SEALS, fcntl.F_SEAL_SEAL | fcntl.F_SEAL_WRITE)
    except OSError:
        os.close(fd)
        raise
    return fd

def main():
    fd = verified_bridge("/opt/bridge.sh", "a" * 64)
    os.set_inheritable(fd, True)
    os.execve("/usr/bin/bash", ["/usr/bin/bash", f"/proc/self/fd/{fd}"], {"PATH": "/usr/bin:/bin"})

if __name__ == "__main__":
    main()

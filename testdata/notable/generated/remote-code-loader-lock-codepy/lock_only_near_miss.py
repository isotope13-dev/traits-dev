import os
import fcntl

LOCK_FILE = "/tmp/remote_code_loader.lock"


def acquire():
    fd = os.open(LOCK_FILE, os.O_CREAT | os.O_RDWR, 0o644)
    fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    return fd

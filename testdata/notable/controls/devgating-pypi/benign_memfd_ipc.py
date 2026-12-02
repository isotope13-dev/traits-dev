import ctypes, os
libc = ctypes.CDLL(None)
def alloc_shm_fd(payload):
    fd = libc.memfd_create(b'ipc_buf', 0)
    os.write(fd, payload)
    os.lseek(fd, 0, os.SEEK_SET)
    return os.read(fd, len(payload))

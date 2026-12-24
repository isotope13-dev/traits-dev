import struct

ALLOW = 0x7FFF0000
ERRNO = 0x00050000


def deny(code):
    return struct.pack("I", ERRNO | code)

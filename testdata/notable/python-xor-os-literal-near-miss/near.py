import os

_KEY = 0x5A


def scramble(data: bytes) -> bytes:
    return bytes(b ^ _KEY for b in data)


SEP = getattr(os, "sep")

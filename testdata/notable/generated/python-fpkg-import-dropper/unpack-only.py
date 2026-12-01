import base64
import lzma

_CH = ("AAAA", "BBBB")


def _unpack(b):
    if b[:4] == b"FPKG":
        return lzma.decompress(b[8:])
    return b


def load():
    return _unpack(base64.b64decode("".join(_CH)))

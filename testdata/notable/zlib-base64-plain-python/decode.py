# Plain decode of a stored archive blob. No reversal, no exec.
import base64
import zlib


def unpack(blob):
    return zlib.decompress(base64.b64decode(blob))

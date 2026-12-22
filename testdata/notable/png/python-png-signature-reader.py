"""Read the pixel size of a PNG from its header, without decoding any pixels."""

import struct

PNG_SIG = b"\x89PNG\r\n\x1a\n"


def png_size(header):
    if len(header) < 24 or header[:8] != PNG_SIG or header[12:16] != b"IHDR":
        return None
    return struct.unpack(">II", header[16:24])

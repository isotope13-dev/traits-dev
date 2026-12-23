"""Send a Telink mesh firmware chunk with a byte-string header."""


def chunk_packet(index, chunk):
    return b"\xc6\x11\x02" + index.to_bytes(2, "little") + chunk

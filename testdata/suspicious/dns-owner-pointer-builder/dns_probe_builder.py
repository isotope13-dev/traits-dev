import struct


def build_pointer_response(query: bytes) -> bytes:
    header = struct.pack("!HHHHHH", 0x1234, 0x8180, 1, 1, 0, 0)
    owner = struct.pack("!H", 0xC000 | (len(query) + 12))
    rdata = bytes((93, 184, 216, 34))
    answer = owner + struct.pack("!HHIH", 1, 1, 60, len(rdata)) + rdata
    return header + query + answer

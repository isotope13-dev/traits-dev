def packet(index, data):
    return b"\xc8\x11\x02" + index.to_bytes(2, "little") + data

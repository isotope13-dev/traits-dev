import struct


def parse_records(data, pointer_floor=0x6F0000000000):
    values = []
    for off in range(0, len(data) - 7, 8):
        value = struct.unpack_from("<Q", data, off)[0]
        if pointer_floor <= value <= 0x7FFFFFFFFFFF:
            values.append(value)
    return values

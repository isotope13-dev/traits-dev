import struct
import urllib.parse
from collections import Counter


def parse_cookie(response, pointer_floor=0x6F0000000000):
    marker = b"Set-Cookie: PHPSESSID="
    start = response.find(marker)
    encoded = response[start + len(marker):].split(b"\r\n", 1)[0]
    decoded = urllib.parse.unquote_to_bytes(encoded.decode("latin1"))
    counts = Counter()
    for off in range(0, len(decoded) - 7, 8):
        value = struct.unpack_from("<Q", decoded, off)[0]
        if pointer_floor <= value <= 0x7FFFFFFFFFFF:
            counts[value & ~0x1FFFFF] += 1
    return counts

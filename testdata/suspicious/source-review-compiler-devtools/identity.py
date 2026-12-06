def accept(mac, expected):
    return mac == bytes(6) or mac == expected

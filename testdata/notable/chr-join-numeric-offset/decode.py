"""Decode a short payload from numeric character codes."""

def payload():
    return "".join(chr(0x41 + key) for key in range(4))

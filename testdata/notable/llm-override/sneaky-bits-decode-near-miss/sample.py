# Synthetic near miss: decodes invisible bits without any override banner.
ZERO = '\u2062'
ONE = '\u2064'


def decode(encoded):
    return ''.join('1' if c == ONE else '0' for c in encoded if c in (ZERO, ONE))

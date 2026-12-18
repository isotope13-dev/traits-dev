import re

PREFIX = "00112233445566778899aabbccddeeff"


def digest_prefix(pattern):
    return re.sub(pattern, "", PREFIX)


SIZE = len(PREFIX)

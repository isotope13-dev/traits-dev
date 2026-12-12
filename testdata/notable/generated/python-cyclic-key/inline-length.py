def transform(payload, secret):
    return bytes(item ^ secret[pos % len(secret)] for pos, item in enumerate(payload))

def transform(payload, secret):
    return bytes(item ^ secret[pos] for pos, item in enumerate(payload))

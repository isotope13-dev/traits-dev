import gzip as _gzip

def pack(payload):
    return _gzip.compress(payload)

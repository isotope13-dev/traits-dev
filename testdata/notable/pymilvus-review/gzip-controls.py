import gzip

def pack(payload):
    return gzip.compress(payload)

quoted = 'gzip.compress(payload)'

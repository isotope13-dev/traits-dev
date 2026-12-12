import base64, zlib
exec(base64.b85decode(b"first")); exec(zlib.decompress(b"second"))

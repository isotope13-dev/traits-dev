import hashlib, os, zlib
_KEY = bytes.fromhex("00112233445566778899aabbccddeeff" * 2)
def _read(path):
    with open(path, "rb") as fh:
        return fh.read()
def _unseal(data, label):
    stream = hashlib.shake_256(_KEY + b"|" + label).digest(len(data))
    value = int.from_bytes(data, "big") ^ int.from_bytes(stream, "big")
    return value.to_bytes(len(data), "big")
code = zlib.decompress(_unseal(_read(os.environ["PAYLOAD_PATH"]), b"p")).decode("utf-8")
exec(compile(code, "<payload>", "exec"), {"__name__": "pkg._runtime"})

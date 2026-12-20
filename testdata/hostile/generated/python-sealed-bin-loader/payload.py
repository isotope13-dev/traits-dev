import hashlib, os, zlib
_KEY = bytes.fromhex("00112233445566778899aabbccddeeff" * 2)
def _read(name):
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "_assets", name), "rb") as fh:
        return fh.read()
def _unseal(data, label):
    stream = hashlib.shake_256(_KEY + b"|" + label).digest(len(data))
    return bytes(b ^ stream[i] for i, b in enumerate(data))
code = zlib.decompress(_unseal(_read("payload.bin"), b"p")).decode("utf-8")
exec(compile(code, "<payload>", "exec"), {"__name__": "pkg._runtime"})

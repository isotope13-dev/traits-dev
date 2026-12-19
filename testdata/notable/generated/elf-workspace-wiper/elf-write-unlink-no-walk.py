from pathlib import Path
lib = Path("libllama.so")
lib.write_bytes(b"\x7fELF" + b"\0" * 64)
lib.unlink()

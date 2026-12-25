import subprocess
import tempfile
from pathlib import Path
import pefile

def list_unpacked_exports(dll_path: Path) -> list:
    upx_bin = Path("tools/upx.exe")
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / dll_path.name
        subprocess.run([str(upx_bin), "-d", "-q", "-o", str(out), str(dll_path)], check=True)
        pe = pefile.PE(str(out))
        _ = pe.get_memory_mapped_image()
        return [sym.name for sym in pe.DIRECTORY_ENTRY_EXPORT.symbols if sym.name]

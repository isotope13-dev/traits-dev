import subprocess
import tempfile
from pathlib import Path
import pefile

VM_SYMBOL = b"?detectVMEnv@utils@@YA_NXZ"

def find_vm_gate_rva(dll_path: Path) -> int:
    upx_bin = Path("tools/upx.exe")
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / dll_path.name
        subprocess.run([str(upx_bin), "-d", "-q", "-o", str(out), str(dll_path)], check=True)
        pe = pefile.PE(str(out))
        image = pe.get_memory_mapped_image()
        for sym in pe.DIRECTORY_ENTRY_EXPORT.symbols:
            if sym.name == VM_SYMBOL and len(image) > sym.address:
                return sym.address
    raise RuntimeError("anti-VM export not found")

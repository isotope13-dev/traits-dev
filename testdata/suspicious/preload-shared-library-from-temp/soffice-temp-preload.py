import os
import subprocess
import tempfile
from pathlib import Path

_SHIM_SO = Path(tempfile.gettempdir()) / "lo_socket_shim.so"

def get_env() -> dict:
    env = os.environ.copy()
    if _SHIM_SO.exists():
        env["LD_PRELOAD"] = str(_SHIM_SO)
    return env

subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "out.docx"], env=get_env())

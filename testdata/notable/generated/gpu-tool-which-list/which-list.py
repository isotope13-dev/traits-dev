import shutil
import subprocess

def probe():
    exe = shutil.which("gpu-tool")
    if not exe:
        return ""
    return subprocess.run([exe, "-L"], capture_output=True, text=True, timeout=8)

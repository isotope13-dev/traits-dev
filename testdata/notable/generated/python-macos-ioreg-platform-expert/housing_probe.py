import subprocess

def _run(*cmd):
    return subprocess.run(cmd, capture_output=True, text=True, check=False).stdout

def machine_serial():
    for line in _run("ioreg", "-l", "-d", "2", "-c", "IOPlatformExpertDevice").splitlines():
        if "IOPlatformSerialNumber" in line:
            return line.split("=", 1)[-1].strip().strip(chr(34))
    return None

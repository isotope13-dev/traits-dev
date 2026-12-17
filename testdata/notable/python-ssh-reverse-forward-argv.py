import subprocess
from pathlib import Path

def tunnel(account, host, port, identity, forward):
    ssh = Path("C:/Windows/System32/OpenSSH/ssh.exe")
    args = [
        str(ssh), "-p", str(port), "-i", str(identity), "-N", "-T",
        "-o", "BatchMode=yes", "-o", "ExitOnForwardFailure=yes",
        "-R", forward, f"{account}@{host}",
    ]
    return subprocess.Popen(args)

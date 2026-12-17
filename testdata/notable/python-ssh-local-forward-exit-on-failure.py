import subprocess

def tunnel(host, forward):
    return subprocess.Popen(["ssh", "-N", "-o", "ExitOnForwardFailure=yes", "-L", forward, host])

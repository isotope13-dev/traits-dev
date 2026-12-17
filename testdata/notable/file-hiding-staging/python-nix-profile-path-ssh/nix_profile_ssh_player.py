import os, subprocess
def run_voice(name):
    """Play audio."""
    remote = "PATH=/home/mike/.nix-profile/bin:/usr/bin; aplay"
    proc = subprocess.Popen(["ssh", "host", remote])
    return proc.pid

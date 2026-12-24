import subprocess
import sys

# Loads a driver by name and terminates whatever PID is given.
DRIVER = "wsftprm.sys"
def main():
    subprocess.run(["sc", "start", DRIVER], check=False)
    print("Usage: killer.py <PID>", sys.argv[1:])

import subprocess
import sys

def worker(payload):
    child = subprocess.Popen(
        [sys.executable, '-c', 'import sys,json; d=sys.stdin.buffer.read(); print(len(json.loads(d)))'],
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        creationflags=0x08000000,
    )
    child.stdin.write(payload)
    child.stdin.close()

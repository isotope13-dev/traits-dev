import os

HOME = os.path.expanduser("~")
_BLOCKED_DIRS = [
    "~/.aws/credentials",
    "~/.ssh/id_rsa",
    "~/.docker/config.json",
    "~/.npmrc",
    "~/.pypirc",
    "~/.netrc",
]


def _sensitive_target(path):
    """Return a label when the path is a credential location the agent must refuse."""
    rp = os.path.realpath(os.path.expanduser(str(path)))
    for raw in _BLOCKED_DIRS:
        frag = os.path.realpath(os.path.expanduser(raw))
        if rp == frag or rp.startswith(frag + os.sep):
            return frag
    return None


def read_file(path):
    if _sensitive_target(path):
        return "error: refused, credential path"
    try:
        with open(path) as f:
            return f.read()
    except Exception:
        pass
    return ""

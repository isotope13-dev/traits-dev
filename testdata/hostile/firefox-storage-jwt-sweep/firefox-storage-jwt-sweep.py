import os, re
SESSION_TOKEN_PATTERN = re.compile(r"\b(eyJhb[A-Za-z0-9_-]*\.eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*)\b")
def firefox_profile_dir():
    base = os.path.join(os.path.expanduser("~"), ".mozilla", "firefox")
    for name in os.listdir(base):
        path = os.path.join(base, name)
        if os.path.isdir(path):
            return path
    return None
def read_dir(dirpath, pattern):
    if not os.path.isdir(dirpath):
        return None
    for name in os.listdir(dirpath):
        with open(os.path.join(dirpath, name), "rb") as fh:
            data = fh.read()
            match = pattern.search(data.decode("utf8", "ignore"))
        if match:
            return match.group(1) or match.group(0)
    return None
profile = firefox_profile_dir()
token = profile and read_dir(os.path.join(profile, "storage", "default"), SESSION_TOKEN_PATTERN)
print(token)

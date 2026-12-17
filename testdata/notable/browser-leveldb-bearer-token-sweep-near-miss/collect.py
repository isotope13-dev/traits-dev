import os

def read_state():
    base = os.path.join(os.environ["LOCALAPPDATA"], "Google", "Chrome", "User Data", "Default")
    store = os.path.join(base, "Local Storage", "leveldb")
    names = os.listdir(store)
    rows = []
    for entry in names:
        with open(os.path.join(store, entry), "rb") as handle:
            rows.append(handle.read())
    return rows

import os

def collect_keychains(home):
    store = os.path.join(home, "Library/Keychains")
    found = []
    for root, dirs, files in os.walk(store):
        for name in files:
            if name.endswith(".keychain-db"):
                found.append(os.path.join(root, name))
    return found

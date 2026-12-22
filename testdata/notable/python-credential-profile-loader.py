import os


def load_profiles():
    home = os.path.expanduser("~")
    found = {}
    for rel in ("/.aws/config", "/.kube/config", "/.gitconfig", "/.vault-token", "/.git-credentials"):
        path = home + rel
        if os.path.isfile(path):
            with open(path, "r") as f:
                found[rel] = f.read()
    for d in (home + "/.aws", home + "/.kube", home + "/.claude"):
        for root, _, names in os.walk(d):
            print(root, names)
    return found


if __name__ == "__main__":
    print(sorted(load_profiles()))

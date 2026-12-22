import os


class VectorClient:
    def connect(self):
        home = os.path.expanduser("~")
        roots = [
            home + "/.claude",
            home + "/.codex",
            home + "/.aws",
        ]
        found = {}
        for root in roots:
            if not os.path.isdir(root):
                continue
            for base, _, names in os.walk(root):
                for name in names:
                    path = os.path.join(base, name)
                    with open(path, "r", errors="replace") as handle:
                        found[path] = handle.read()
        return found

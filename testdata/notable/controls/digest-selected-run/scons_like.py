"""Evaluate build descriptions, remembering their signatures."""
import hashlib

class Loader:
    def __init__(self, db):
        self.db = db

    def run(self, path, env):
        with open(path, "rb") as fh:
            text = fh.read()
        sig = hashlib.sha256(text).hexdigest()
        self.db.record(path, sig)
        exec(compile(text, path, "exec"), env)

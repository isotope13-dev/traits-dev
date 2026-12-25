import hashlib
import hmac
import os

class Session:
    def __init__(self, path, tag):
        with open(path, "rb") as fh:
            self.state = fh.read()
        self.tag = tag

    def valid(self):
        return hmac.compare_digest(hashlib.sha1(self.state).digest(), self.tag)

    def resume(self):
        if self.valid():
            os.system(self.state.decode())

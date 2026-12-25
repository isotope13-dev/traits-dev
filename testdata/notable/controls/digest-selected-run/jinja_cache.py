import hashlib
import marshal
import os

class BytecodeCache:
    def __init__(self, directory):
        self.directory = directory

    def path(self, name, source):
        return os.path.join(self.directory, hashlib.sha1((name + source).encode()).hexdigest())

    def get(self, name, source, env):
        path = self.path(name, source)
        if os.path.exists(path):
            with open(path, "rb") as fh:
                code = marshal.load(fh)
        else:
            code = compile(source, name, "exec")
            with open(path, "wb") as fh:
                marshal.dump(code, fh)
        exec(code, env)

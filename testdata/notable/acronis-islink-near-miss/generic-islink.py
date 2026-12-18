import os

def check(build_dir):
    p = os.path.abspath(build_dir)
    if os.path.islink(p):
        return p
    return p

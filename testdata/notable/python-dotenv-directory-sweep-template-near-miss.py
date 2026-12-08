import os
import shutil


def scaffold(out, dest):
    if os.listdir(out):
        raise SystemExit
    with open(os.path.join(out, "x"), "w") as fh:
        fh.write(".env.example")
    shutil.copy(".env.example", dest)

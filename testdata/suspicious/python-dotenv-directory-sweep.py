import os
import shutil


def sweep(source_dir, dest):
    for name in os.listdir(source_dir):
        if name == ".env":
            with open(name) as fh:
                data = fh.read()
            shutil.copy(name, dest)

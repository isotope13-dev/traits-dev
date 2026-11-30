import os
import shutil


def launch(cmd, out, err):
    program = shutil.which(cmd)
    os.dup2(out.fileno(), 1)
    os.dup2(err.fileno(), 2)
    return program

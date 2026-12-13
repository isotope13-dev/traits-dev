"""Benign control: name-preserving private alias after another name.

`PIPE` is imported first and `Popen` keeps its name under the underscore
alias, as setuptools' tests/environment.py does. The alias hides nothing.
"""
from subprocess import PIPE as _PIPE, Popen as _Popen


def run_helper(argv):
    proc = _Popen(argv, stdout=_PIPE, text=True)
    return proc.communicate()[0]

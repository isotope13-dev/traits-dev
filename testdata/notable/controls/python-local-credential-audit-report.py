"""Control: an explicitly invoked audit writes sensitive findings locally."""

import builtins
import logging
import os


def write_local_audit_report():
    logger = logging.getLogger("security_audit")
    logger.addHandler(logging.FileHandler("/packages/report.txt", mode="w"))

    original_print = builtins.print
    builtins.print = logger.info
    try:
        print(dict(os.environ))
        for path in ("/proc/self/environ", "~/.docker/config.json"):
            with open(os.path.expanduser(path), encoding="utf-8") as handle:
                print(handle.read())
    finally:
        builtins.print = original_print

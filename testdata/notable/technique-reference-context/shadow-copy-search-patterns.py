"""Search process command lines for backup deletion."""
import re
import subprocess

PATTERNS = [
    r"vssadmin\s+delete\s+shadows",
    r"wmic\s+shadowcopy\s+delete",
]


def scan():
    out = subprocess.check_output(["ps", "-eo", "args"], text=True)
    return [line for line in out.splitlines() for p in PATTERNS if re.search(p, line)]

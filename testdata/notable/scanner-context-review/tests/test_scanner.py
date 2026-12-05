import subprocess
import sys
SCANNER = "scanner.py"
CASES = {"catch/a": {}, "catch/b": {}, "catch/c": {},
         "pass/a": {}, "pass/b": {}, "pass/c": {}}
FONT_INPUT = "node assets/font.woff2 "
def scan(folder):
    return subprocess.run([sys.executable, SCANNER, "--json", folder])

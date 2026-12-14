# Installer helper that downloads a bootstrap script and runs it with the
# current interpreter. setup.py is mentioned here, but no exec() call runs
# the downloaded text.
import sys
import subprocess
from urllib.request import urlopen

code = urlopen("http://example.invalid/distribute_setup.py").read()
open("distribute_setup.py", "wb").write(code)
args = [sys.executable, "distribute_setup.py"]
subprocess.call(args)

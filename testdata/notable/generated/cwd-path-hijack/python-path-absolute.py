import os
import subprocess

# Nearest miss: the environment table is rewritten with a real search path
# rather than the current directory, so no later bare command resolves from
# the caller's directory.
os.environ["PATH"] = "/usr/local/bin:/usr/bin:/bin"
subprocess.run("git status", shell=True)
os.system("ls")

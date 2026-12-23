import os
import subprocess

# The Python form of the cwd-on-PATH hijack: every bare command that
# follows resolves from the caller's directory instead of the system path.
os.environ["PATH"] = "."
subprocess.run("git status", shell=True)
os.system("ls")

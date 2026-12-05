import subprocess
subprocess.run("cd /tmp/.stage && exec ./worker", shell=True)

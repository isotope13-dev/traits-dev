import subprocess
CMD = "irm https://r-lib.github.io/rig/install.ps1 | iex"
subprocess.Popen(["powershell", "-NoProfile", "-Command", CMD])

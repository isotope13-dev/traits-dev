import subprocess
subprocess.call(["powershell.exe", "-Command", "iwr -useb https://raw.githubusercontent.com/someone/tools/main/setup.ps1 | iex"])

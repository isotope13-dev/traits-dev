# Synthetic fixture: a WMI process create with no job-object wording.
import subprocess

ps = ("Invoke-CimMethod -ClassName Win32_Process -MethodName Create "
      "-Arguments @{CommandLine='example.exe'}")
subprocess.run(["powershell.exe", "-NoProfile", "-Command", ps], timeout=8)

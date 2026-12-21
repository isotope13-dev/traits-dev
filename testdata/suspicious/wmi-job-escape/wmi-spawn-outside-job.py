# Synthetic fixture: WMI launch whose comment states it runs outside the
# parent job. Never run.
import subprocess

# The child is started through WMI so it runs outside any parent Job Object.
ps = ("Invoke-CimMethod -ClassName Win32_Process -MethodName Create "
      "-Arguments @{CommandLine='example.exe'}")
subprocess.run(["powershell.exe", "-NoProfile", "-Command", ps], timeout=8)

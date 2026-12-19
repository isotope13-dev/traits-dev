import subprocess
subprocess.run([
    "powershell.exe",
    "-NoProfile",
    "-WindowStyle", "Hidden",
    "-ExecutionPolicy", "Bypass",
    "-File", "stage.ps1",
])

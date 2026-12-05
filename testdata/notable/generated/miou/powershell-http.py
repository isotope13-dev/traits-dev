import subprocess
script = "Invoke-RestMethod -Uri https://example.invalid -Method POST"
subprocess.run(["powershell.exe", "-NoProfile", "-Command", script])

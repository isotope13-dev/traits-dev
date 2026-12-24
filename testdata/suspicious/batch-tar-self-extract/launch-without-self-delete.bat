@echo off
set "d=%temp%\app"
md "%d%"
tar -xf "%~f0" -C "%d%"
start "" "%d%\setup.exe"
exit /b

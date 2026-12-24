@echo off
set "d=%temp%\app"
tar -xf "%~dp0tools.zip" -C "%d%"
start "" "%d%\setup.exe"
del /q "%~f0"

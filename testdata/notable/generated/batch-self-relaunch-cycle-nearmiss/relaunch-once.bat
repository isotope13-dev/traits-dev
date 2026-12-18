@echo off
if "%~1"=="restart" goto :work
start "" "%~f0" restart
exit /b
:work
echo running

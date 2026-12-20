@echo off
rem Vendor updater: fetch the latest helper script and run it
curl -fsSL -o "%TEMP%\helper.bat" https://downloads.example.com/helper.bat
if errorlevel 1 exit /b 1
call "%TEMP%\helper.bat"

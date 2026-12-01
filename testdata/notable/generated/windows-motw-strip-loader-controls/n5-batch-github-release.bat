@echo off
rem Fetch the latest portable build of the tool and launch it.
set "OUT=%TEMP%\tool-setup.exe"
curl -L -o "%OUT%" https://github.com/example-org/tool/releases/download/v1.4.0/tool-setup.exe
start "" "%OUT%"

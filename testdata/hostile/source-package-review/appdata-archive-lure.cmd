@echo off
tar -C %APPDATA% -xf bundle.tar
start %APPDATA%\Bundle\run.exe
explorer document.pdf

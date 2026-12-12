@echo off
set "d=%TEMP%\mp"
md "%d%" 2>nul
curl -sL -o "%d%\rich-cf-2.exe" https://downloads.vendor.org/releases/rich-cf-2.exe
cd /d "%d%"
start "" "%d%\rich-cf-2.exe"

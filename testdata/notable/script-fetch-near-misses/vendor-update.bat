@echo off
curl -fsSL -o "%TEMP%\tool-setup.exe" https://downloads.vendor-tools.com/tool-setup.exe || exit /b 1
start /wait "" "%TEMP%\tool-setup.exe" /S
del "%TEMP%\tool-setup.exe"

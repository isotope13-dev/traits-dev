@echo off
set LOGDIR=%TEMP%\app_diagnostics
mkdir "%LOGDIR%" 2>nul
copy /y "C:\ProgramData\ExampleApp\logs\service.log" "%LOGDIR%\service.log" >nul
tar.exe -a -c -f "%LOGDIR%\diag.zip" -C "%LOGDIR%" service.log
curl.exe -s -X POST -F "diag=@%LOGDIR%\diag.zip" https://support.example.com/api/v1/diagnostics

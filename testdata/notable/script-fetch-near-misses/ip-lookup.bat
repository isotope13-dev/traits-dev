@echo off
for /f "delims=" %%i in ('curl -s https://api.ipify.org') do set IP=%%i
for /f "tokens=2 delims=: " %%a in ('nslookup intranet.corp.local ^| find "Address"') do set ADDR=%%a
echo %IP% %ADDR%

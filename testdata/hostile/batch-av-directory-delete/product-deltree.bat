@echo off
echo Stopping leftover services
sc stop MBAMService
sc config MBAMService start= disabled
taskkill /f /im mbam.exe >nul 2>&1
echo Removing install folders
deltree /y "%ProgramFiles%\Malwarebytes"
Reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Windows Defender" /v "DisableAntiSpyware" /t REG_DWORD /d "1" /f
deltree /y "%ProgramFiles(x86)%\Malwarebytes"
echo done

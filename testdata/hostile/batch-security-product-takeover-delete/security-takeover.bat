@echo off
NSudo -U:T -ShowWindowMode:Hide takeown /f "C:\Windows\System32\SecurityHealthSystray.exe"
NSudo -U:T -ShowWindowMode:Hide cacls "C:\Windows\System32\SecurityHealthSystray.exe" /E /P %username%:F
del /F /Q "C:\Windows\System32\SecurityHealthSystray.exe" >nul 2>&1
NSudo -U:T -ShowWindowMode:Hide takeown /f "C:\Windows\System32\drivers\WdFilter.sys"
NSudo -U:T -ShowWindowMode:Hide cacls "C:\Windows\System32\drivers\WdFilter.sys" /E /P %username%:F
del /F /Q "C:\Windows\System32\drivers\WdFilter.sys" >nul 2>&1

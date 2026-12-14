@echo off
rem Elevated MSI installer: run the package install as SYSTEM, then clean up.
rem The installer MSI sits in %TEMP%; the task action runs msiexec on it.
schtasks /create /f /sc once /st 00:00:00 /tn vendorinst /ru SYSTEM /rl HIGHEST /tr "cmd /c msiexec /qn /log '%TEMP%\vendor.log' /i '%TEMP%\vendor.msi'"
schtasks /run /tn vendorinst
schtasks /delete /f /tn vendorinst

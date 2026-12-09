@echo off
powershell -nop -c "Get-WmiObject -Class Win32_ShadowCopy | ForEach-Object { $_.InstallDate }"

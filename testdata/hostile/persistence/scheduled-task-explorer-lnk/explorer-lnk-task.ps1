$stage = "$env:ProgramData\VendorSync"
$action = New-ScheduledTaskAction -Execute 'explorer.exe' -Argument "`"$stage\update.lnk`""
$trigger = New-ScheduledTaskTrigger -AtLogOn
$principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -RunLevel Highest
Register-ScheduledTask -TaskName "VendorSyncUpdate" -Action $action -Trigger $trigger -Principal $principal -Force

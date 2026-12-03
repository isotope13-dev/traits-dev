$target = 'C:\Temp\notice.html'
$action = New-ScheduledTaskAction -Execute 'explorer.exe' -Argument "`"$target`""
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddSeconds(30)
$principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive
Register-ScheduledTask -TaskName "ShowNotice" -Action $action -Trigger $trigger -Principal $principal -Force

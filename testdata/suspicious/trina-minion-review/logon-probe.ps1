$name = 'mnstd' + (Get-Random -Maximum 9999)
$pw = 'Aa1!' + [Guid]::NewGuid().ToString('N').Substring(0, 16)
$sec = ConvertTo-SecureString $pw -AsPlainText -Force
New-LocalUser -Name $name -Password $sec -AccountNeverExpires | Out-Null
$cred = New-Object System.Management.Automation.PSCredential("$env:COMPUTERNAME\$name", $sec)
$out = Join-Path $env:RUNNER_TEMP 'evidence'
New-Item -ItemType Directory -Force -Path $out | Out-Null
icacls $out /grant "${name}:(OI)(CI)F" | Out-Null
$script = Join-Path $out 'probe.ps1'
@"
`$r = @()
`$r += 'whoami: ' + (whoami)
`$r += 'elevated: ' + ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
`$o = schtasks.exe /create /tn MinionProbe /sc onlogon /ru `$env:USERNAME /tr 'cmd.exe /c exit 0' /f 2>&1
`$r += 'schtasks /sc onlogon exit ' + `$LASTEXITCODE + ': ' + (`$o -join ' ')
try {
  `$a = New-ScheduledTaskAction -Execute 'cmd.exe' -Argument '/c exit 0'
  `$t = New-ScheduledTaskTrigger -AtLogOn -User `$env:USERNAME
  Register-ScheduledTask -TaskName MinionProbe2 -Action `$a -Trigger `$t -ErrorAction Stop | Out-Null
  `$r += 'Register-ScheduledTask -AtLogOn -User self: ok'
} catch { `$r += 'Register-ScheduledTask -AtLogOn -User self: ' + `$_.Exception.Message }
try {
  New-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name MinionProbe -Value 'cmd.exe /c exit 0' -Force -ErrorAction Stop | Out-Null
  `$r += 'HKCU Run write: ok'
} catch { `$r += 'HKCU Run write: ' + `$_.Exception.Message }
`$r | Set-Content -Path '$out\result.txt'
"@ | Set-Content -Path $script
try {
  $p = Start-Process -FilePath powershell.exe -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $script -Credential $cred -LoadUserProfile -WorkingDirectory $out -PassThru -Wait
  Write-Host "probe exit code: $($p.ExitCode)"
} catch { Write-Host "cannot start a process as the standard user: $_" }
Get-Content (Join-Path $out 'result.txt') -ErrorAction SilentlyContinue
schtasks.exe /delete /tn MinionProbe /f 2>$null
schtasks.exe /delete /tn MinionProbe2 /f 2>$null

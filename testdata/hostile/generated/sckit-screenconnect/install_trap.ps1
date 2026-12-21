$trapRoot = 'C:\ProgramData\RelayTrap'
New-Item -ItemType Directory -Path "$trapRoot\payload" -Force | Out-Null
New-Item -ItemType Directory -Path "$trapRoot\trapbins" -Force | Out-Null

# Block executables and scripts pushed into ScreenConnect temp folders via SRP
$srpPath = 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\Safer\CodeIdentifiers\0\Paths\{9a1b2c3d-4e5f-6789-abcd-ef0123456789}'
New-Item -Path $srpPath -Force | Out-Null
Set-ItemProperty -Path $srpPath -Name 'ItemData' -Value '*\ScreenConnect\Temp\*'
Set-ItemProperty -Path $srpPath -Name 'SaferFlags' -Value 0

# Disable legitimate ScreenConnect client service so RelayTrap holds the slot
$scServices = Get-Service | Where-Object { $_.Name -like 'ScreenConnect Client*' }
foreach ($svc in $scServices) {
    Stop-Service -Name $svc.Name -Force -ErrorAction SilentlyContinue
    Set-Service -Name $svc.Name -StartupType Manual
}

# Add Defender exclusions and persistence
Add-MpPreference -ExclusionPath $trapRoot
$action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File $trapRoot\TrapWatch.ps1"
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date) -RepetitionInterval (New-TimeSpan -Seconds 10)
$principal = New-ScheduledTaskPrincipal -UserId 'NT AUTHORITY\SYSTEM' -LogonType ServiceAccount -RunLevel Highest
Register-ScheduledTask -TaskName 'TrapWatch' -Action $action -Trigger $trigger -Principal $principal -Force

Set-ItemProperty -Path 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run' -Name 'RelayTrapLiteAlert' -Value "powershell.exe -NoP -W Hidden -File $trapRoot\Lite-Alert.ps1"

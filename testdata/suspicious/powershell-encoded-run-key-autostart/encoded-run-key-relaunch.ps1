# Test fixture: an encoded PowerShell relaunch that also registers itself under
# the per-user Run key. The encoded payload decodes to a harmless echo.
$encoded = 'VwByAGkAdABlAC0ATwB1AHQAcAB1AHQAIAB0AGUAcwB0AA=='
$bytes = [Convert]::FromBase64String($encoded)
$command = 'powershell.exe -NoProfile -EncodedCommand ' + $encoded
$relaunch = powershell.exe -NoProfile -EncodedCommand $encoded
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'Updater' -Value $command

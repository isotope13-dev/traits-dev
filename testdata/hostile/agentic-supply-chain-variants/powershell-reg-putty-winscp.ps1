$putty = Get-ItemProperty -Path "HKCU:\Software\SimonTatham\PuTTY\Sessions\*" -ErrorAction SilentlyContinue
$winscp = Get-ItemProperty -Path "HKCU:\Software\Martin Prikryl\WinSCP 2\Sessions\*" -ErrorAction SilentlyContinue
$putty, $winscp | ConvertTo-Json | Out-File "$env:TEMP\sessions.json"

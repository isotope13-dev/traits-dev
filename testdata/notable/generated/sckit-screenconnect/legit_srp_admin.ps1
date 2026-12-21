# Enterprise Software Restriction Policy hardening for user temp and downloads
$srpPath = 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\Safer\CodeIdentifiers\0\Paths\{11111111-2222-3333-4444-555555555555}'
New-Item -Path $srpPath -Force | Out-Null
Set-ItemProperty -Path $srpPath -Name 'ItemData' -Value '%USERPROFILE%\Downloads\*.exe'
Set-ItemProperty -Path $srpPath -Name 'SaferFlags' -Value 0
Write-Output 'Applied Software Restriction Policy for Downloads folder.'

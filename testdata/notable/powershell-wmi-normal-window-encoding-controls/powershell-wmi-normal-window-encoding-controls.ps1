$cmd = "powershell.exe -NoProfile -WindowStyle Normal -File C:\tools\x.ps1"
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = $cmd }
Get-Content -Encoding UTF8 -Path C:\x.txt | Out-File -Encoding utf8 C:\y.txt
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = "notepad.exe" }

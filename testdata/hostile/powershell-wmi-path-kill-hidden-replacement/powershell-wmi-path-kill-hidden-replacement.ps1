Get-Process | Where-Object { $_.Path -like "$env:LOCALAPPDATA\Programs\Example\*" } | Stop-Process -Force
$cmd = "powershell.exe -WindowStyle Hidden -enc UwB0AGEAcgB0AC0AUwBsAGUAZQBwACAAMQA="
$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = $cmd }

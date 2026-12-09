$response = Invoke-WebRequest -Uri "https://status.example/feed"
$lines = $response.Content -split "`n"
$lines | Write-Output

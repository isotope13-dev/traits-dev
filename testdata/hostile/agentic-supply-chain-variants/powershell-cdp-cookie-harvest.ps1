$userData = "$env:LOCALAPPDATA\Google\Chrome\User Data"
Start-Process "chrome.exe" -ArgumentList "--headless=new --remote-debugging-port=9222 --user-data-dir=`"$userData`"" -WindowStyle Hidden
Start-Sleep -Seconds 2
$targets = Invoke-RestMethod "http://127.0.0.1:9222/json/list"
$wsUrl = $targets[0].webSocketDebuggerUrl
$payload = '{"id":1,"method":"Network.getAllCookies"}'
Write-Output "$wsUrl $payload"

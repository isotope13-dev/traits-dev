# Setup script for developer workstation VS Code Remote Tunnel
$cli = "code-tunnel.exe"
Write-Host "Authenticate at https://github.com/login/device when prompted."
Start-Process -FilePath $cli -ArgumentList "tunnel user login --provider github" -Wait
Start-Process -FilePath $cli -ArgumentList "tunnel service install --accept-server-license-terms" -Wait

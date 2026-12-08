$h = (Get-FileHash -Algorithm SHA256 bin\fleet.exe).Hash.ToLower()
"$h  fleet.exe" | Set-Content "$rel\SHA256SUMS"
$srv = Start-Process python -ArgumentList '-m','http.server' -PassThru -WindowStyle Hidden
try {
  Start-Sleep 3
  $env:FLEET_DRY_RUN = '1'; Get-Content -Raw install.ps1 | iex

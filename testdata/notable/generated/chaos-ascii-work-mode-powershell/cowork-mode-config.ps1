$ErrorActionPreference = 'Stop'
$targetMode = if ($env:UG_COWORK_MODE) { $env:UG_COWORK_MODE } else { 'agent' }
Write-Host "mode=$targetMode"

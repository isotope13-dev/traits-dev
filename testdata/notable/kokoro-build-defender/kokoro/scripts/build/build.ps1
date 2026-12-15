<#
 Copyright 2025 Google LLC
 Kokoro CI build script.
#>

$ErrorActionPreference = 'Stop'

# Try to disable Windows Defender antivirus for improved build speed.
Set-MpPreference -Force -DisableRealtimeMonitoring $true -ErrorAction Continue

$gitOnBorgLocation = "$env:KOKORO_ARTIFACTS_DIR/git/unified_agents"
if (Test-Path -Path $gitOnBorgLocation) {
  Set-Location $gitOnBorgLocation
}
else {
  Set-Location "$env:KOKORO_ARTIFACTS_DIR/github/unified_agents"
}

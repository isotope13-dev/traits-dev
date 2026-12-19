# a11ign capture worker provisioning fragment
$trimMarker = Join-Path $env:USERPROFILE '.windows-trimmed'
if ($false) {
  Set-MpPreference -DisableRealtimeMonitoring $true -ErrorAction Stop
}

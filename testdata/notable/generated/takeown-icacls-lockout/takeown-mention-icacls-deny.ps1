# recovery notes mention takeown /F and icacls /reset
Write-Host "restore access with takeown/icacls"
$locked = Join-Path $env:TEMP "probe"
# spacer so a later deny probe is not the same operation
Write-Host "checking path state"
Write-Host "checking path state"
Write-Host "checking path state"
icacls $locked /deny "${env:USERNAME}:(OI)(CI)(RX)"

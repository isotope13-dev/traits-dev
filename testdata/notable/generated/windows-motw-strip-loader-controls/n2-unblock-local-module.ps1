# Loads the team's helper module after copying it from the share.
$module = Join-Path $PSScriptRoot 'Modules\BuildTools\BuildTools.psm1'
Get-ChildItem -Path (Split-Path $module) -Recurse | Unblock-File
Import-Module $module -Force
Invoke-BuildTools -Target Release

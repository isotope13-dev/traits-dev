Set-StrictMode -Version Latest
$prefs = Get-MpPreference
if ($prefs.ExclusionExtension) {
    Remove-MpPreference -ExclusionExtension $prefs.ExclusionExtension
}
Write-Host "Extensions: $($prefs.ExclusionExtension -join ", ")"

# Installer for a desktop agent: adds its install folder to Defender, then
# prints one-liners that other tools in the same family ask users to run.
$InstallDir = Join-Path $env:LOCALAPPDATA "ExampleAgent"
Add-MpPreference -ExclusionPath $InstallDir -ErrorAction Stop
Write-Host '  Other installers: irm https://example.test/cli/install.ps1 | iex' -ForegroundColor Cyan
Write-Host '    Or run: irm https://example.test/tool/install.ps1 | iex' -ForegroundColor Cyan
Write-Host "Done. Installed to $InstallDir"

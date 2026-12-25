$latest = Invoke-RestMethod -Uri 'https://updates.acme-tools.com/version.txt'
Write-Host "Latest $latest"
$source = Get-Content -Raw .\NativeHelper.cs
Add-Type -TypeDefinition $source
[Acme.Helper]::Run()

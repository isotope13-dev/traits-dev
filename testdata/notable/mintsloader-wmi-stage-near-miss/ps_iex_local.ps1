$cfg = Invoke-RestMethod -Uri "https://api.example.test/settings"
$script = Get-Content -Raw "C:\tools\setup.ps1"
Invoke-Expression $script
Write-Output $cfg.version

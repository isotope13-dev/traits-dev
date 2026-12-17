$ErrorActionPreference = 'Stop'
$url = 'https://downloads.example-vendor.com/agent/AgentSetup.msi'
$msi = Join-Path $env:ProgramData 'AgentSetup.msi'
Invoke-WebRequest -Uri $url -OutFile $msi -UseBasicParsing
$r = ([wmiclass]'Win32_Process').Create("msiexec.exe /i $msi /qn")
Write-Host "Installer started: $($r.ProcessId)"

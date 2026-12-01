# Installs the Contoso monitoring agent on a workstation.
# Run from an elevated PowerShell prompt during onboarding.
$ErrorActionPreference = 'Stop'
$msi = Join-Path $env:TEMP 'ContosoAgent.msi'

# Fetch the signed installer from the vendor download portal.
Invoke-WebRequest -Uri 'https://downloads.contoso.com/agent/ContosoAgent-4.2.1.msi' -OutFile $msi -UseBasicParsing

# Install quietly and wait so the exit code can be checked.
$p = Start-Process -FilePath 'msiexec.exe' -ArgumentList "/i `"$msi`" /qn /norestart" -Wait -PassThru
if ($p.ExitCode -ne 0) { throw "msiexec failed with $($p.ExitCode)" }
Write-Host 'Contoso agent installed.'

# Run tests with an isolated profile so user modules do not leak in
$tmpHome = Join-Path ([IO.Path]::GetTempPath()) ('pester-home-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $tmpHome | Out-Null
$env:USERPROFILE = $tmpHome
$env:HOME = $tmpHome
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = 'pwsh'
$psi.Arguments = '-NoProfile -Command Invoke-Pester ./tests'
$psi.CreateNoWindow = $true
[System.Diagnostics.Process]::Start($psi).WaitForExit()

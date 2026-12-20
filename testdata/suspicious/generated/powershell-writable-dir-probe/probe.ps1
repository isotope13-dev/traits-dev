Get-ChildItem $env:USERPROFILE -Recurse -ErrorAction SilentlyContinue
$probe = Join-Path $env:TEMP 'probe.txt'
Set-Content -Path $probe -Value 'x'
Remove-Item -Force $probe

$ErrorActionPreference = "SilentlyContinue"
dir C:\Users -Recurse -Directory | ForEach-Object {
    $Probe = Join-Path $_.FullName "wtest.tmp"
    Set-Content -LiteralPath $Probe -Value "x"
    Remove-Item -LiteralPath $Probe -Force
}

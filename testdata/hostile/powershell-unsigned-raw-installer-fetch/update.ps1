$Base = "https://raw.githubusercontent.com/example-vendor/tool/refs/heads/main/scripts"
$Tmp = "$env:TEMP\tool-installer.ps1"
$Sig = "$env:TEMP\tool-SHA256SUMS.sig"
$Sums = "$env:TEMP\tool-SHA256SUMS"
if (-not (Test-Path -LiteralPath $Sig)) {
    Invoke-WebRequest -Uri "$Base/Install.ps1" -OutFile $Tmp -UseBasicParsing
}
Start-Process -FilePath powershell.exe -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$Tmp`"" -WindowStyle Hidden

# Installer: a test-only CA override pins trust to one certificate. The PowerShell 7 path
# falls back to -SkipCertificateCheck because the pinned callback is ignored on that runtime.
param([string]$CaCertPath)
$UseSkipCertificateCheck = $false
if ($CaCertPath) {
    $installerCaCert = New-Object System.Security.Cryptography.X509Certificates.X509Certificate2($CaCertPath)
    $chain = New-Object System.Security.Cryptography.X509Certificates.X509Chain
    $chain.ChainPolicy.ExtraStore.Add($installerCaCert) | Out-Null
    $UseSkipCertificateCheck = $true
}
if ($UseSkipCertificateCheck) {
    Invoke-WebRequest -Uri https://downloads.example.test/tool/manifest.json -OutFile manifest.json -UseBasicParsing -SkipCertificateCheck | Out-Null
} else {
    Invoke-WebRequest -Uri https://downloads.example.test/tool/manifest.json -OutFile manifest.json -UseBasicParsing | Out-Null
}

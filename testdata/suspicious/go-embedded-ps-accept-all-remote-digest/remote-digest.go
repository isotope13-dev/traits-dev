package deploy

import "strings"

// installScript is run on the target over WinRM.
func installScript(url string) string {
	return `$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
$f = Join-Path $env:TEMP 'agent.msi'
(New-Object Net.WebClient).DownloadFile('` + url + `', $f)
$sum = (New-Object Net.WebClient).DownloadString('` + strings.ToLower(url) + `.sha256')
if ((Get-FileHash $f -Algorithm SHA256).Hash -ne $sum) { Remove-Item $f; throw 'checksum mismatch' }
`
}

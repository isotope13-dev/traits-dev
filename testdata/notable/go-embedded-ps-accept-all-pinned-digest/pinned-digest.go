package deploy

import "strings"

// installScript is run on the target over WinRM.
func installScript(url, sum string) string {
	return `$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
$f = Join-Path $env:TEMP 'agent.msi'
(New-Object Net.WebClient).DownloadFile('` + url + `', $f)
if ((Get-FileHash $f -Algorithm SHA256).Hash -ne '` + strings.ToUpper(sum) + `') { Remove-Item $f; throw 'checksum mismatch' }
`
}

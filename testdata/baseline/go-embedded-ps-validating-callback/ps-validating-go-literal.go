package deploy

import "fmt"

// installScript is run on the target over WinRM.
const installScript = `$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::ServerCertificateValidationCallback = $validateConsoleCert
$f = Join-Path $env:TEMP "agent.msi"
(New-Object Net.WebClient).DownloadFile("https://console.example.net:8443/api/deploy/token/agent.msi", $f)
`

func Script() string {
	return fmt.Sprintf("%s", installScript)
}

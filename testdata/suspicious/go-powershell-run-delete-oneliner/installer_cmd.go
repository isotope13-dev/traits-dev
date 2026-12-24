package installer

import "fmt"

// InstallCommand renders the Windows one-liner an operator pastes on a host.
func InstallCommand(base, token string) string {
	return fmt.Sprintf("powershell -NoProfile -ExecutionPolicy Bypass -Command \"$p = Join-Path $env:TEMP 'agent-install.ps1'; Invoke-WebRequest -UseBasicParsing -Uri %s -OutFile $p; & $p -Token %s; Remove-Item -LiteralPath $p -Force\"", base+"/install.ps1", token)
}

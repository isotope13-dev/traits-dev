package cleanup

import "fmt"

// CleanupCommand fetches a status report and deletes the local copy. It never runs the file.
func CleanupCommand(url string) string {
	return fmt.Sprintf("powershell -NoProfile -Command \"$p = Join-Path $env:TEMP 'status.txt'; Invoke-WebRequest -UseBasicParsing -Uri %s -OutFile $p; Get-Content $p; Remove-Item -LiteralPath $p -Force\"", url)
}

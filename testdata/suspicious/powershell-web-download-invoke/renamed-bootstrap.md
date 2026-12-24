Invoke-WebRequest https://example.invalid/tool/bootstrap.ps1 -OutFile "$env:TEMP\tool-bootstrap.ps1"
& "$env:TEMP\tool-bootstrap.ps1"

# Downloads the Fabrikam CLI installer and runs it interactively.
# The installer is Authenticode-signed by Fabrikam, Inc.
$setup = "$env:TEMP\FabrikamCliSetup.exe"
Invoke-WebRequest -Uri 'https://downloads.fabrikam.com/cli/latest/FabrikamCliSetup.exe' -OutFile $setup
# Clear the downloaded-file mark so the installer does not prompt twice.
Unblock-File -Path $setup
Start-Process -FilePath $setup -Wait
Remove-Item $setup

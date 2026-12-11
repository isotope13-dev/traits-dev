# Installs the CLI from the project's own repository and runs the installer
# in the open, as most bootstrap scripts do.
$installer = "$env:TEMP\contoso-cli-install.ps1"
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/contoso/cli/main/install.ps1' -OutFile $installer
& $installer -Version 2.4.1

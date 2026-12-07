# Documented opt-in: -Insecure (default off) skips cert checks for LAN self-signed certs.
if ($script:Insecure -and $PSVersionTable.PSVersion.Major -lt 6) {
	[Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
}

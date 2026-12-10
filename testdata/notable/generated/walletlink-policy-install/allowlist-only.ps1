
# Corporate allowlist configuration for approved extension
$path = "HKLM:\SOFTWARE\Policies\Google\Chrome\ExtensionInstallAllowlist"
if (-not (Test-Path $path)) { New-Item -Path $path -Force | Out-Null }
Set-ItemProperty -Path $path -Name "1" -Value "nmmhkkegccagdldgiimedpiccmgmieda"

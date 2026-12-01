# Benign control: IT Active Directory & EDR posture audit reporting to internal corporate endpoint
$ad = Get-ADObject -Filter * -ResultSetSize 500
$gmsa = Get-ADServiceAccount -Filter *
$admins = Get-ADGroupMember -Identity "Domain Admins"
$cs = Get-Service -Name "CSFalconService" -ErrorAction SilentlyContinue
$body = @{ ad = $ad.Count; gmsa = $gmsa.Count; admins = $admins.Count; sensor = $cs.Status } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "https://inventory.corp.example.com/api/audit" -Body $body -ContentType "application/json"

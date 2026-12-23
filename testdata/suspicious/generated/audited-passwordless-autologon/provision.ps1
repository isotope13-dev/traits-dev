$WorkerAccount = 'fixture-worker'
New-LocalUser -Name $WorkerAccount -NoPassword -FullName 'fixture worker' | Out-Null
Add-LocalGroupMember -Group 'Administrators' -Member $WorkerAccount
$winlogon = 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon'
Set-ItemProperty $winlogon -Name AutoAdminLogon -Value '1' -Type String -Force
Set-ItemProperty $winlogon -Name DefaultUserName -Value $WorkerAccount -Type String -Force
$w = Get-ItemProperty $winlogon -ErrorAction Stop
if ($w.PSObject.Properties.Name -contains 'DefaultPassword') { throw 'Stored password remains' }
$lsa = 'HKLM:\SYSTEM\CurrentControlSet\Control\Lsa'
$limit = (Get-ItemProperty $lsa -Name LimitBlankPasswordUse).LimitBlankPasswordUse
$keys = 'C:\ProgramData\ssh\administrators_authorized_keys'

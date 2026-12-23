# a11ign capture worker provisioning fragment (self-declared identity; must not suppress the finding)
$WorkerAccount = 'fixture-worker'
New-LocalUser -Name $WorkerAccount -NoPassword -FullName 'fixture worker' | Out-Null
Add-LocalGroupMember -Group 'Administrators' -Member $WorkerAccount
$winlogon = 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon'
Set-ItemProperty $winlogon -Name AutoAdminLogon -Value '1' -Type String -Force
Set-ItemProperty $winlogon -Name DefaultUserName -Value $WorkerAccount -Type String -Force

$group = "Administrators"
$adsi = [ADSI]"WinNT://$env:COMPUTERNAME"
$existing.SetPassword($Password)

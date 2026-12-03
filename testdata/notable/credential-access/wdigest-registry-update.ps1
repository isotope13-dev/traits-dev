Set-ItemProperty -Path HKLM:\SOFTWARE\Vendor\Updater -Name UpdateMode -Value 1
Set-ItemProperty -Path HKLM:\SYSTEM\CurrentControlSet\Control\Lsa -Name everyoneincludesanonymous -Value 0
Write-Output "Registry baseline applied."

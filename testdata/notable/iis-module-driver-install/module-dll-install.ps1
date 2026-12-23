$appcmd="$env:windir\System32\inetsrv\appcmd.exe"
$mod="C:\Windows\System32\inetsrv\mylib.dll"
$r = (& $appcmd install module /name:MyCompanyModule "/image:$mod" /add:true 2>&1) | Out-String
& $appcmd recycle apppool "/apppool.name:DefaultAppPool" | Out-Null

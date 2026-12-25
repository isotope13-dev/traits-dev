$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut("$env:USERPROFILE\Desktop\Google Chrome.lnk")
$args = [string]$shortcut.Arguments
$cleaned = [regex]::Replace($args, '--load-extension=("[^"]*"|\S+)', '').Trim()
$shortcut.Arguments = $cleaned
$shortcut.Save()

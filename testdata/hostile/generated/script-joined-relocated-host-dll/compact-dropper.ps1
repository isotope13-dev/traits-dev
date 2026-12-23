$dir = [Environment]::GetFolderPath('ApplicationData')
$sys = [Environment]::SystemDirectory
$prog = Join-Path $sys 'rundll32.exe'
$dst = Join-Path $dir 'updater'
New-Item -ItemType Directory -Path $dst -Force | Out-Null
Copy-Item -Path $prog -Destination (Join-Path $dst 'updater.exe')
$bytes = [Convert]::FromBase64String('TVqQAAMAAAAEAAAA')
[IO.File]::WriteAllBytes((Join-Path $dst 'helper.dll'), $bytes)

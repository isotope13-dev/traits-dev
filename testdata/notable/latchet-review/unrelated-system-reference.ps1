$sys = [Environment]::GetFolderPath('System')
$tool = Join-Path $sys 'WindowsPowerShell\v1.0\powershell.exe'
Start-Process $tool -Wait




















$dst = [Environment]::GetFolderPath('LocalApplicationData')
$target = Join-Path $dst 'network.exe'
Copy-Item $verifiedExe $target
$dll = Join-Path $dst 'wintun.dll'
[IO.File]::WriteAllBytes($nullFile, [byte[]]@())
Invoke-WebRequest $releaseUrl -OutFile $archive

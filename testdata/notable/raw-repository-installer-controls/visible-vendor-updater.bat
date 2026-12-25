@echo off
rem Visible updater from the vendor's own release host
powershell -NoProfile -Command "$file = Join-Path $env:TEMP 'setup.exe'; Invoke-WebRequest -Uri 'https://downloads.example.com/app/setup.exe' -OutFile $file; Start-Process -FilePath $file -Wait; Remove-Item -Path $file -Force"

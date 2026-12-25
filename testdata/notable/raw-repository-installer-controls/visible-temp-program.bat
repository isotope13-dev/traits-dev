@echo off
powershell -NoProfile -Command "$file = Join-Path $env:TEMP 'tool.exe'; Invoke-WebRequest -Uri 'https://github.com/example/tool/raw/main/tool.exe' -OutFile $file; Start-Process -FilePath $file -Wait"

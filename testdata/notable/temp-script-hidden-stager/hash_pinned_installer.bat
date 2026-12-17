@echo off
net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell -Command "Start-Process '%~f0' -Verb RunAs"
    exit /b
)
powershell -ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden -Command "iwr -UseBasicParsing 'https://releases.vendor-example.com/install.ps1' -OutFile \"$env:TEMP\install.ps1\"; if ((Get-FileHash \"$env:TEMP\install.ps1\" -Algorithm SHA256).Hash -ne 'E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855') { exit 1 }; powershell -ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden -File \"$env:TEMP\install.ps1\"; Remove-Item \"$env:TEMP\install.ps1\" -Force"

@echo off
rem Build prerequisites
powershell -Command "& {Invoke-WebRequest -Uri "https://go.dev/dl/go1.19.7.windows-amd64.msi" -OutFile '%TEMP%\go.msi'}"
start /wait msiexec /i "%TEMP%\go.msi"

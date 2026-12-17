@echo off
powershell -ExecutionPolicy Bypass -Command "iwr -UseBasicParsing 'https://company-artifacts-prod.s3.us-east-2.amazonaws.com/setup.ps1' -OutFile \"$env:TEMP\setup.ps1\"; powershell -ExecutionPolicy Bypass -File \"$env:TEMP\setup.ps1\""

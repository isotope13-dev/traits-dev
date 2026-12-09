@echo off
cmd.exe /c C:\ProgramData\plink.exe -ssh -P 443 -pw TestPass -batch -hostkey SHA256:testkey user@5.180.20.229 -R 10001:127.0.0.1:8080 > C:\ProgramData\temp\out.txt 2>&1 & timeout 20 & del C:\ProgramData\temp\out.txt

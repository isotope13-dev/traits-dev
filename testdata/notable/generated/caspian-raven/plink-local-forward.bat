@echo off
"C:\Program Files\PuTTY\plink.exe" -ssh -P 22 -i C:\Users\admin\.ssh\id_rsa.ppk admin@10.0.0.5 -L 8080:127.0.0.1:80

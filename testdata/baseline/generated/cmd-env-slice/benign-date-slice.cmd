@echo off
set YYYY=%DATE:~10,4%
set MM=%DATE:~4,2%
set LAST=%PATH:~-1%
echo Backup started %YYYY%-%MM%
echo Checking curl and powershell availability for https://example.com

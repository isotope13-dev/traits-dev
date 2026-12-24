@echo off
set "TMPAPI=%TEMP%\tool-%RANDOM%%RANDOM%-api.json"
set "TMPTAG=%TEMP%\tool-%RANDOM%%RANDOM%-tag.txt"
findstr /I /C:"tag_name" "%TEMP%\tool-%RANDOM%%RANDOM%-api.json" >"%TEMP%\tool-%RANDOM%%RANDOM%-tag.txt" 2>nul

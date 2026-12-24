@echo off
takeown /f "%USERPROFILE%\Projects\build-cache\output.log"
cacls "%USERPROFILE%\Projects\build-cache" /E /P %username%:F
del /F /Q "%TEMP%\build-cache\output.tmp"

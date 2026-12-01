@echo off
REM Test fixture: installs a connection profile through the cmstp command line.
cmstp.exe /au "%TEMP%\route.inf" /s

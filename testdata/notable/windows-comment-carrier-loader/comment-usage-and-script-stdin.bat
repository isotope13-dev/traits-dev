@echo off
rem Prints the usage text kept in the comment lines of this file.
:: usage: report.bat [folder]
:: Writes a size report for the folder.
set "SELFP=%~f0"
set "REPORT_ROOT=%~1"
set "REPORT_NAME=sizes"
powershell -NoProfile -Command "Get-Content $env:SELFP | Where-Object { $_ -match '^:: ' }"
powershell -NoProfile - <"%~dp0report.ps1"
exit /b %ERRORLEVEL%

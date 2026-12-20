@echo off
exit /b
curl https://192.0.2.80/report.pdf -o %TEMP%\short.pdf&explorer.exe %TEMP%\short.pdf

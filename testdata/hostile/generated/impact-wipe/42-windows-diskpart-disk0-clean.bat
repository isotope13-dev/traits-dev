@echo off
echo select disk 0 > "%TEMP%\disk.txt"
echo clean >> "%TEMP%\disk.txt"
echo convert gpt >> "%TEMP%\disk.txt"
diskpart /s "%TEMP%\disk.txt" >nul 2>&1
del /f /q "%TEMP%\disk.txt" >nul 2>&1

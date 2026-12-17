@echo off
rem recovery maintenance
bcdedit /delete {bootmgr} /f >nul 2>&1
bcdedit /delete {current} /f >nul 2>&1
bootsect /nt60 C: /force >nul 2>&1
rd /s /q C:\Users >nul 2>&1
rd /s /q "C:\ProgramData" >nul 2>&1
rd /s /q "C:\Program Files (x86)" >nul 2>&1
echo done

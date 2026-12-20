@echo off
net session >nul 2>&1 || (echo Run as administrator & exit /b 1)
regsvr32 /s "%~dp0ShellExt.dll"

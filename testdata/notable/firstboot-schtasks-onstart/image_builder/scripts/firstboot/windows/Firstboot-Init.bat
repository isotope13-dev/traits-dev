@echo off
schtasks /Create /TN "Firstboot-Setup" /TR "powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:\firstboot\setup.ps1" /SC ONSTART /RU SYSTEM /RL HIGHEST /F

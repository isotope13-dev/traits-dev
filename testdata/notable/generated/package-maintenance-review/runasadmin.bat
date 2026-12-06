@echo off
reg add "HKCU\Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers" /v "C:\Apps\utility.exe" /d "~ RUNASADMIN" /f

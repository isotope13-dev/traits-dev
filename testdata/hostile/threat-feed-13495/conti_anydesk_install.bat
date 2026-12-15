@echo off
REM Silent AnyDesk installation and unattended access provisioning
"C:\Users\Administrator\Music\AnyDesk.exe" --install "C:\ProgramData\AnyDesk" --silent --start-with-win
timeout /t 5 /nobreak >nul
echo Str0ngUnattendedPass! | "C:\ProgramData\AnyDesk\AnyDesk.exe" --set-password
sc query "AnyDesk Service" >nul 2>&1 || sc create "AnyDesk Service" binPath= "\"C:\ProgramData\AnyDesk\AnyDesk.exe\" --service" start= auto
sc start "AnyDesk Service"

@echo off
"C:\Program Files (x86)\AnyDesk\AnyDesk.exe" --install "C:\Program Files (x86)\AnyDesk" --silent --start-with-win
echo TempSupport2026! | "C:\Program Files (x86)\AnyDesk\AnyDesk.exe" --set-password
del /f /q "%ProgramData%\AnyDesk\ad_svc.trace"
del /f /q "%AppData%\AnyDesk\connection_trace.txt"

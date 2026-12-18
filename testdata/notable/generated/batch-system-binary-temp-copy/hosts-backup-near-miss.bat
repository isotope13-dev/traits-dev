@echo off
rem back up hosts before editing
copy %windir%\system32\drivers\etc\hosts %temp%\hosts.bak
notepad %windir%\system32\drivers\etc\hosts

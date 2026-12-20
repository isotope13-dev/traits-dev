@echo off
start "" /min node.exe server.js
start "" /min "%ProgramFiles%\Emu\emu.exe" -rom "%USERPROFILE%\roms\game.bin"
copy wallpaper.theme "%APPDATA%\Microsoft\Windows\Themes\corp.theme"

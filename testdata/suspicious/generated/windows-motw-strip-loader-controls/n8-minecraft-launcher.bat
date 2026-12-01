@echo off
rem Update the modpack launcher inside the Minecraft folder and start it.
curl -L -o "%APPDATA%\.minecraft\launcher\packlauncher.exe" https://cdn.examplepacks.net/launcher/packlauncher.exe
start "" "%APPDATA%\.minecraft\launcher\packlauncher.exe"

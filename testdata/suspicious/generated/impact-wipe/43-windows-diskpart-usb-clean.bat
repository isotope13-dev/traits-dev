@echo off
echo select disk 2 > "%TEMP%\usb.txt"
echo clean >> "%TEMP%\usb.txt"
diskpart /s "%TEMP%\usb.txt"

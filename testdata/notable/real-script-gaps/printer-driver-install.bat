@echo off
rem Installs the office printer from the print server's driver package.
curl -L -o "%TEMP%\driver.zip" https://downloads.example.com/printers/driver.zip
tar -xf "%TEMP%\driver.zip" -C "%TEMP%\driver"
rundll32 printui.dll,PrintUIEntry /if /b "Office Printer" /f "%TEMP%\driver\oem.inf" /r "IP_10.0.0.20" /m "Office Printer"

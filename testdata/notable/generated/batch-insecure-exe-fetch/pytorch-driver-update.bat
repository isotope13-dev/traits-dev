@echo off
set F=580.88-desktop-win10-win11.exe
set "L=https://ossci-windows.s3.amazonaws.com/%F%"
curl --retry 3 -kL %L% --output %F%
start /wait %F% -s -noreboot

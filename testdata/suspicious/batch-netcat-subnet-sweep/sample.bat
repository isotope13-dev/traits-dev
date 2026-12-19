@echo off
for /L %%i in (1,1,254) do (
    start /B cmd /c "echo ROOT | nc -w1 192.168.1.%%i 445 2>nul"
    start /B cmd /c "echo ROOT | nc -w1 192.168.1.%%i 22 2>nul"
)

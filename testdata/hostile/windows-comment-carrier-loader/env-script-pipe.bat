@echo off
setlocal
set "a1=$x=1;"
set "a2=$y=2;"
set "a3=$z=3;"
set "a4=$x+$y+$z"
set "GO=iex ($env:a1+$env:a2+$env:a3+$env:a4)"
cmd /v:on /c "echo !GO!| powershell -NoProfile -"
exit /b

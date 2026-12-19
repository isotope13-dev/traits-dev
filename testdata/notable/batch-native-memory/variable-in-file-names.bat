@echo off
set VER=2
powershell -NoProfile -Command "[IO.File]::Copy('tool%VER%x.zip', 'out%VER%x.zip')"
copy build%VER%final.txt out\

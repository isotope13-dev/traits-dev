@echo off
:begin
echo [1] Videos
echo [2] Notes
set /p op=Type option:
if "%op%"=="1" goto videos
if "%op%"=="2" goto notes
goto begin
:videos
start https://videos.example.com/channel
goto begin
:notes
start https://docs.example.com/notes
goto begin

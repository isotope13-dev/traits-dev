@echo off
set "FL=-w QJXhiQJXddenQJX -c QJX#QJX"
powershell %FL:QJX=%
set ME=%~0
copy %ME:QJX=% "%ME%.bin" /y
call "%ME%%FL:QJX=%"

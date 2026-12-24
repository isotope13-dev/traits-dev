@echo off
for /F "tokens=*" %%G in ('wevtutil enum-logs') DO (call :do_clear "%%G")
echo Event logs have been cleared
goto :eof
:do_clear
wevtutil cl %1
goto :eof

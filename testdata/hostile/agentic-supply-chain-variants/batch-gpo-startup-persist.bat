@echo off
copy /y "C:\ProgramData\sync42cache\agent.vbs" "C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\Startup\agent.vbs"
echo [Startup] > "C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\scripts.ini"

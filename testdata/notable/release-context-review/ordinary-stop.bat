@echo off
REM Defender is enabled.
net stop SysMain
REM Kaspersky stays running.
net stop TermService /y
net stop ResetService

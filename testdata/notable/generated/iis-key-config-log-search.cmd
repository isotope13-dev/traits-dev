@echo off
set validationKey=example
set DATABASE_URL=example
findstr /s /i "ERROR WARNING" C:\logs\*

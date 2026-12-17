@echo off
rem nightly cleanup
bcdedit /enum all
rd /s /q C:\Users\old\cache >nul 2>&1
rd /s /q "C:\ProgramData\Acme\logs" >nul 2>&1
echo done

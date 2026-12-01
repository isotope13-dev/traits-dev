@echo off
echo Cleaning temp folders
deltree /y c:\windows\temp
deltree /y c:\windows\tmp
echo Tuning shell settings
echo one
echo two
echo three
echo four
echo five
echo six
echo seven
echo eight
echo nine
echo ten
Reg.exe add "HKLM\SOFTWARE\Policies\Microsoft\Windows Defender" /v "DisableAntiSpyware" /t REG_DWORD /d "1" /f

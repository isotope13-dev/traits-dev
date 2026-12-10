@echo off
reg delete HKLM\Software\MyApp /f
reg delete HKCU\Software\MyApp /f
reg delete HKCR\MyApp /f

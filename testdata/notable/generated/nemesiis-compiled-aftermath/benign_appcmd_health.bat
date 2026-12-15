@echo off
%windir%\system32\inetsrv\appcmd.exe list apppool /state:Started

@echo off
powershell -Command "Start-Process '%~f0' -Verb RunAs"
powershell -WindowStyle Hidden -Command "Write-Output ready"

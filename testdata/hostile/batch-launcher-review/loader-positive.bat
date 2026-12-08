@echo off
powershell -Command "$p=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('V3JpdGUtT3V0cHV0IDE=')); Invoke-Expression $p; Start-Process powershell -ArgumentList $p -WindowStyle Hidden"

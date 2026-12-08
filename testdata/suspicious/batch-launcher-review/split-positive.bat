@echo off
powershell -Command "iex (('65-66-67' -split '-' | ForEach-Object { [char]$_ }) -join '')"

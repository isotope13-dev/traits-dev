Start-Process -WindowStyle Hidden -FilePath 'powershell' -ArgumentList '-enc','aQBuAGUAcgB0ACAAaQBuAGUAcgB0ACAAaQBuAGUAcgB0ACAAaQBuAGUAcgB0AA=='
Get-ChildItem C:\Reports | Export-Csv C:\Reports\index.csv

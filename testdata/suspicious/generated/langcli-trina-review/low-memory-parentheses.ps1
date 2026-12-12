$mem = (Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory
if ($mem -lt 4000000000) { exit(1) }

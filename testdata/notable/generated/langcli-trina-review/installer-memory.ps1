$mem = (Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory
if ($mem -lt 4000000000) { Exit-Setup "Requires more RAM" }

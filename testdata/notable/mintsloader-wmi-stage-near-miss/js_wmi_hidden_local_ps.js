var svc = GetObject("winmgmts:root\\cimv2");
var su = svc.Get("Win32_ProcessStartup").SpawnInstance_();
su.ShowWindow = 0;
var p = svc.Get("Win32_Process");
p.Create("powershell.exe -NoProfile -File C:\\ProgramData\\Contoso\\backup.ps1", null, su, null);

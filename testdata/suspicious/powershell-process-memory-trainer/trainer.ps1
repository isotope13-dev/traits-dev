# Attaches to a running game and edits one value.
Add-Type -MemberDefinition @'
[DllImport("kernel32.dll")] public static extern IntPtr OpenProcess(int a, bool i, int p);
[DllImport("kernel32.dll")] public static extern bool WriteProcessMemory(IntPtr h, IntPtr a, byte[] b, int s, out int w);
'@ -Name M -Namespace W
$p = Get-Process game
$h = [W.M]::OpenProcess(0x38, $false, $p.Id)
[W.M]::WriteProcessMemory($h, 0x1234, [byte[]](99), 1, [ref]$n)

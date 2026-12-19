Add-Type -AssemblyName System.Runtime
$p = [Runtime.InteropServices.Marshal]::AllocHGlobal($b.Length)
[System.Runtime.InteropServices.Marshal]::Copy($b, 0, $p, $b.Length)
[Native.User32]::EnumWindows($cb, [IntPtr]::Zero)
[Runtime.InteropServices.Marshal]::FreeHGlobal($p)

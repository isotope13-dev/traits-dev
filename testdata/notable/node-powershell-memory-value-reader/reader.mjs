import { execFileSync } from "node:child_process"
import { writeFileSync } from "node:fs"
const src = `
using System; using System.Runtime.InteropServices;
public class R {
  [DllImport("kernel32.dll")] static extern IntPtr OpenProcess(int a, bool b, int c);
  [DllImport("kernel32.dll")] static extern bool ReadProcessMemory(IntPtr h, IntPtr a, byte[] b, int n, out IntPtr r);
  [DllImport("kernel32.dll")] static extern int VirtualQueryEx(IntPtr h, IntPtr a, ref M m, int n);
}`
writeFileSync("r.cs", src)
writeFileSync("r.ps1", "Add-Type -LiteralPath 'r.cs'\n[R]::Find(" + process.argv[2] + ")")
const out = execFileSync("powershell.exe", ["-ExecutionPolicy", "Bypass", "-File", "r.ps1"], { encoding: "utf8" })
const m = /"health_points"\s*:\s*"([^"]+)"/.exec(out)
console.log(m && m[1])

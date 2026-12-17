const { spawnSync } = require("child_process");
const WAVE_IN = `
using System.Runtime.InteropServices;
public static class Recorder {
  [DllImport("winmm.dll")] static extern int waveInOpen(out IntPtr h, int dev, ref Fmt f, IntPtr cb, IntPtr inst, int flags);
}`;
// A plain helper import, no hidden encoded PowerShell launch.
spawnSync("powershell.exe", ["-NoProfile", "-Command", "Get-Date"]);
console.log(WAVE_IN);

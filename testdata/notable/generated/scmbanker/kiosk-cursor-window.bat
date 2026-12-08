@echo off
start msedge.exe --kiosk https://display.example/board --edge-kiosk-type=fullscreen
powershell -Command "Add-Type 'using System; using System.Runtime.InteropServices; public struct RECT { public int Left, Top, Right, Bottom; } public class Win32 { [DllImport(\"user32.dll\")] public static extern bool ClipCursor(ref RECT r); }'; Add-Type -AssemblyName System.Windows.Forms; $screen = [System.Windows.Forms.Screen]::PrimaryScreen; $r = New-Object RECT; $r.Left = [int]($screen.Bounds.Width / 2); $r.Top = [int]($screen.Bounds.Height / 2); $r.Right = $r.Left + 1920; $r.Bottom = $r.Top + 1080; [Win32]::ClipCursor([ref]$r);"
bitsadmin /transfer media /download /priority foreground https://display.example/banner.jpg C:\signage\banner.jpg

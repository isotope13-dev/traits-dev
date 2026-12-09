using System;
using System.Diagnostics;
using System.IO;
using Microsoft.Win32;

namespace AppInstaller
{
    public class Installer
    {
        public static void InstallToProgramFiles()
        {
            string self = Process.GetCurrentProcess().MainModule.FileName;
            string dest = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "MyApp", "MyApp.exe");
            File.Copy(self, dest, true);
            using var run = Registry.CurrentUser.OpenSubKey("Software\\Microsoft\\Windows\\CurrentVersion\\Run", true);
            run?.SetValue("MyApp", dest, RegistryValueKind.String);
        }
    }
}

using System;
using System.Diagnostics;
using Microsoft.Win32;

namespace PolicyRepairTool
{
    public class Repair
    {
        public static void RestoreTaskManager()
        {
            using RegistryKey key = Registry.CurrentUser.CreateSubKey("Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\System");
            key?.SetValue("DisableTaskMgr", 0, RegistryValueKind.DWord);
            var procs = Process.GetProcessesByName("Taskmgr");
            Console.WriteLine("Running Taskmgr instances: " + procs.Length);
        }
    }
}

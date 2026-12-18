// Synthetic near-miss fixture: verifies a typed password for an unlock screen
// and registers an ordinary per-user Run entry. It stores no credential and
// writes no logon script.
using System;
using System.Runtime.InteropServices;
using Microsoft.Win32;

static class LoginCheck
{
    [DllImport("advapi32.dll", SetLastError = true)]
    static extern bool LogonUser(string user, string domain, string pass, int type, int provider, out IntPtr token);

    static bool Verify(string user, string pass)
    {
        IntPtr token;
        bool ok = LogonUser(user, ".", pass, 8, 0, out token);
        return ok;
    }

    static void RegisterAutostart(string exePath)
    {
        using (var run = Registry.CurrentUser.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run", true))
        {
            run.SetValue("ExampleNotes", "\"" + exePath + "\"", RegistryValueKind.String);
        }
    }
}

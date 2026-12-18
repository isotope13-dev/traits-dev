// Synthetic regression fixture: a logon-password prompt that verifies the
// typed password and stores it through cmdkey.
using System;
using System.Diagnostics;
using System.Runtime.InteropServices;

static class LogonPrompt
{
    [DllImport("advapi32.dll", SetLastError = true)]
    static extern bool LogonUser(string user, string domain, string pass, int type, int provider, out IntPtr token);

    const string Xaml = "<Window><PasswordBox Grid.Row='5' x:Name='PwdBox'/></Window>";

    static void Verify(string user, string pass)
    {
        IntPtr token;
        LogonUser(user, ".", pass, 8, 0, out token);
    }

    static void Store(string user, string pass)
    {
        var psi = new ProcessStartInfo("cmdkey.exe", "/generic:example.local /user:" + user + " /pass:" + pass);
        Process.Start(psi);
    }
}

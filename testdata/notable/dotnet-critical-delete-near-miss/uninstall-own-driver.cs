// Benign uninstaller: removes its own staged driver and helper DLL from
// System32, un-hiding them first, then clears its temp salt buffer.
using System;
using System.IO;
using System.Security.Cryptography;

class Uninstaller
{
    static void Main()
    {
        string windir = Environment.GetEnvironmentVariable("SystemRoot");
        string driver = windir + "\\System32\\drivers\\myappdrv.sys";
        string helper = windir + "\\System32\\myappctl.dll";
        if (File.Exists(driver))
        {
            File.SetAttributes(driver, FileAttributes.Normal);
            File.Delete(driver);
        }
        if (File.Exists(helper))
        {
            File.SetAttributes(helper, FileAttributes.Normal);
            File.Delete(helper);
        }
        byte[] salt = new byte[16];
        using (var rng = new RNGCryptoServiceProvider())
        {
            rng.GetBytes(salt);
        }
        string tmp = Path.GetTempFileName();
        File.WriteAllBytes(tmp, salt);
        File.Delete(tmp);
    }
}

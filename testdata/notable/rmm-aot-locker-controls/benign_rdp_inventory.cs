using System;
using System.IO;

namespace RdpHealthCheck
{
    public class RdpAudit
    {
        public static void CheckBinary()
        {
            string path = Path.Combine(Environment.SystemDirectory, "termsrv.dll");
            Console.WriteLine("Checking TermService library at " + path + ", exists=" + File.Exists(path));
        }
    }
}

// Minimal form of a MrVRTxx generated client stub: appended config record
// behind the VRTXX_CFG magic and the hardcoded RC4 transport key.
using System;
using System.IO;
using System.Text;
class Client {
    static string Host = "127.0.0.1";
    static int Port = 4444;
    static readonly byte[] Magic = Encoding.UTF8.GetBytes("VRTXX_CFG:");
    static byte[] Rc4(byte[] data) {
        byte[] key = Encoding.UTF8.GetBytes("vrtxx-horror-key-2026");
        return data;
    }
    static void ReadConfig() {
        byte[] bytes = File.ReadAllBytes("client.exe");
        if (bytes == null) { Console.WriteLine("no VRTXX_CFG record"); }
    }
}

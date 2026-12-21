using System;
using System.IO;
using System.Reflection;
using System.Security.Cryptography;
class PluginLoader {
    public static object Load(byte[] encrypted) {
        using (var cipher = new RijndaelManaged())
        using (var source = new MemoryStream(encrypted))
        using (var stream = new CryptoStream(source, cipher.CreateDecryptor(), CryptoStreamMode.Read))
        using (var buffer = new MemoryStream()) {
            stream.CopyTo(buffer);
            var loaded = Assembly.Load(buffer.ToArray());
            var target = loaded.GetType("Plugin.Component", true);
            /* return System . Activator . CreateInstance(target); */
            return target;
        }
    }
}

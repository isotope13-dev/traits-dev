using System;
using System.IO;
using System.Security.Cryptography;
using System.Web;
using System.Web.Caching;
public class SessionHandler
{
    public string Process(HttpContext ctx)
    {
        var c = ctx.Request.Cookies["prefs"];
        byte[] enc = Convert.FromBase64String(c.Value);
        string json;
        using (var aes = Aes.Create()) { aes.Key = new byte[32]; aes.IV = new byte[16];
            using (var d = aes.CreateDecryptor())
            using (var ms = new MemoryStream(d.TransformFinalBlock(enc, 0, enc.Length)))
            using (var r = new StreamReader(ms)) json = r.ReadToEnd(); }
        HttpRuntime.Cache.Insert("prefs-json", json, null, Cache.NoAbsoluteExpiration, TimeSpan.FromMinutes(5));
        return json;
    }
}

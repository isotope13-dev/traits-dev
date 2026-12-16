using System;
using System.Net;
using System.Net.Security;
using System.Security.Cryptography.X509Certificates;

public class ApiClient {
    private static bool CheckCert(object s, X509Certificate cert, X509Chain chain, SslPolicyErrors err) {
        return cert != null && cert.Subject == "CN=api.contoso.com";
    }
    public static void Ping() {
        ServicePointManager.ServerCertificateValidationCallback = CheckCert;
        var rng = new Random();
        int jitter = rng.Next(500);
        var req = (HttpWebRequest)WebRequest.Create("https://api.contoso.com/health?j=" + jitter);
        using (var r = req.GetResponse()) {}
    }
}

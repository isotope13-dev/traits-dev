using System;
using System.Net.Http;
using System.Runtime.InteropServices;
using System.Security.Cryptography.X509Certificates;
using System.Text;

namespace AdfsClientDiag
{
    public class AuthHelper
    {
        private const int CERT_HASH_PROP_ID = 3;

        [DllImport("crypt32.dll", SetLastError = true)]
        private static extern bool CertGetCertificateContextProperty(IntPtr pCertContext, int dwPropId, byte[] pvData, ref uint pcbData);

        [DllImport("crypt32.dll", SetLastError = true)]
        private static extern bool CertSerializeCertificateStoreElement(IntPtr pCertContext, uint dwFlags, byte[] pbElement, ref uint pcbElement);

        public static string ExchangeCode(string host, string code)
        {
            using var http = new HttpClient();
            var url = $"https://{host}/adfs/oauth2/token/";
            var content = new StringContent($"grant_type=authorization_code&client_id=29d9ed98-a469-4536-ade2-f981bc1d605e&code={code}", Encoding.UTF8, "application/x-www-form-urlencoded");
            return http.PostAsync(url, content).Result.Content.ReadAsStringAsync().Result;
        }
    }
}

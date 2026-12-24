# Certificate policy that checks the chain itself and rejects bad peers.
Add-Type @"
using System.Net;
using System.Security.Cryptography.X509Certificates;
public class CheckingCertsPolicy : ICertificatePolicy {
    public bool CheckValidationResult(ServicePoint sp, X509Certificate cert, WebRequest req, int problem) { return problem == 0; }
}
"@
[System.Net.ServicePointManager]::CertificatePolicy = New-Object CheckingCertsPolicy

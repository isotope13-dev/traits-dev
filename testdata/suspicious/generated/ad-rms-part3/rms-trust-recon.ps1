# Inspect AD RMS cross-forest trust policies and configuration database tables
nltest /domain_trusts /all_trusts

$sql = @"
SELECT TrustedIdentityDomainId, Name, IsImported, IsSecurityIdentifiersAllowed, TrustedEmailDomains
FROM DRMS_TrustedIdentityDomain;
SELECT LicensorCertificateId, CertificateType FROM DRMS_LicensorPrivateKey;
"@

$adminEndpoint = "http://rms.partner.local/_wmcs/admin/TrustPolicyMgr.asmx"
Invoke-WebRequest -Uri $adminEndpoint -UseDefaultCredentials -Method Post -Body @"
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetTrustedUserDomains xmlns="http://microsoft.com/DRM/AdminService" />
  </soap:Body>
</soap:Envelope>
"@

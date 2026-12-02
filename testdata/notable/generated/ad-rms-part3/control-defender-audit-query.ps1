# Defender SQL audit query to detect cross-forest AD RMS license forgery
$auditQuery = @"
SELECT
    srv.ServiceRequestId,
    srv.UserDomain,
    srv.UserName,
    srv.UserHostAddress,
    srv.RequestType,
    xrml.Name AS IssuedPrincipalEmail,
    xrml.ID AS IssuedPrincipalSid
FROM dbo.ServiceRequestView AS srv
JOIN dbo.ServiceRequestAndCertificate AS srac ON srv.ServiceRequestId = srac.ServiceRequestId
JOIN dbo.Certificate AS cert ON srac.CertificateId = cert.CertificateId
JOIN dbo.XrmlObject AS xrml ON cert.IssuedPrincipalObjectId = xrml.ObjectId
WHERE srv.RequestType = 'AcquireLicense'
  AND srv.Succeeded = 1;
"@
Invoke-Sqlcmd -ServerInstance "sql-rms-log.corp.local" -Database "DRMS_Logging" -Query $auditQuery

# Turn off certificate checks for one call to a self-signed lab endpoint.
Invoke-RestMethod -Uri https://self-signed.example.test/api -SkipCertificateCheck

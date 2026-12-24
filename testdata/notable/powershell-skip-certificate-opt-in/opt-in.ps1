# Certificate checks stay on unless the operator passes -Insecure.
param([switch]$Insecure)
Invoke-RestMethod -Uri https://api.example.test/status -SkipCertificateCheck:$Insecure

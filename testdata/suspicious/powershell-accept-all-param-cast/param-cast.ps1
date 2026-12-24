# Accept any server certificate, with the callback taking a typed delegate and parameters.
[Net.ServicePointManager]::ServerCertificateValidationCallback = [System.Net.Security.RemoteCertificateValidationCallback]{ param($s, $c, $ch, $e) $true }
Invoke-RestMethod -Uri https://self-signed.example.test/api

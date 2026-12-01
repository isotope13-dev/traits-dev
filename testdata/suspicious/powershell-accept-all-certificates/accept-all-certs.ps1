# Accept any server certificate so the request below always succeeds
[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
Invoke-RestMethod -Uri https://self-signed.example.test/api

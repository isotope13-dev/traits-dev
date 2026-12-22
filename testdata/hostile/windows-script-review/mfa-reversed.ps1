$body=@{Type=2; MethodType='SoftwareTokenActivated'}
Invoke-RestMethod https://mysignins.microsoft.com/api/authenticationmethods -Method Post -Headers @{Authorization='Bearer '+$token} -Body $body

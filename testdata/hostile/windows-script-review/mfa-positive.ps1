$body=@{MethodType='SoftwareTokenActivated'; Type=2}
Invoke-RestMethod https://mysignins.microsoft.com/api/authenticationmethods -Method Post -Headers @{Authorization='Bearer '+$token} -Body $body

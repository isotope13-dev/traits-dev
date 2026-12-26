param([string]$Panel = "https://panel.example.invalid", [string]$BodyJson)
Invoke-RestMethod -Uri "$Panel/Services/AuthenticationService.ashx/TryLogin" -Method Post -Body $BodyJson -SessionVariable sc
Invoke-RestMethod -Uri "$Panel/Services/PageService.ashx/GetLiveData" -Method Post -WebSession $sc -Body '[[],{}]'

Set-SPOUser -Site "https://contoso.sharepoint.com/sites/finance" -LoginName "employee@contoso.com" -IsSiteCollectionAdmin $false
Get-SPOUser -Site "https://contoso.sharepoint.com/sites/finance" -LoginName "employee@contoso.com" | Select IsSiteCollectionAdmin

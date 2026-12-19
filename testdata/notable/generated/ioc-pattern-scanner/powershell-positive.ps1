$IOCPattern = 'gh-token-monitor|IfYouRevokeThisTokenItWillWipeTheComputerOfTheOwner'
Get-Content $Target | Select-String -Pattern $IOCPattern

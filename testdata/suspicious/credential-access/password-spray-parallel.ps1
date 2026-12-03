$ctx = New-Object System.DirectoryServices.AccountManagement.PrincipalContext([System.DirectoryServices.AccountManagement.ContextType]::Domain, $domain)
$workers = $users | ForEach-Object -Parallel {
    $principalContext = New-Object System.DirectoryServices.AccountManagement.PrincipalContext($using:ctxType, $using:domain)
    $principalContext.ValidateCredentials($_.SamAccountName, $using:Password)
} -ThrottleLimit 15

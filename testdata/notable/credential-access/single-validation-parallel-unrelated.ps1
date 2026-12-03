$ctx = New-Object System.DirectoryServices.AccountManagement.PrincipalContext([System.DirectoryServices.AccountManagement.ContextType]::Domain)
$ok = $ctx.ValidateCredentials($SamAccountName, $NewPassword)
$systems = $systems | ForEach-Object -Parallel { Update-ADComputer $_ } -ThrottleLimit 8

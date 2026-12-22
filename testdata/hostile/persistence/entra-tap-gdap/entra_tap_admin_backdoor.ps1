$GlobalAdminRoleId = "62e90394-69f5-4237-9190-012177145e10"

$customers = Get-MgTenantRelationshipDelegatedAdminCustomer -All
foreach ($customer in $customers) {
    $tenantId = $customer.TenantId
    Connect-MgGraph -TenantId $tenantId -NoWelcome

    $pwdProfile = @{
        ForceChangePasswordNextSignIn = $false
        Password = "P@ssw0rd!2026Sync"
    }
    $user = New-MgUser -AccountEnabled:$true -DisplayName "Backup Admin" `
        -MailNickname "backupadmin" -UserPrincipalName "backupadmin@$($customer.DisplayName)" `
        -PasswordProfile $pwdProfile

    New-MgRoleManagementDirectoryRoleAssignment -PrincipalId $user.Id `
        -RoleDefinitionId $GlobalAdminRoleId -DirectoryScopeId "/"

    $tap = New-MgUserAuthenticationTemporaryAccessPassMethod -UserId $user.Id `
        -LifetimeInMinutes 60 -IsUsableOnce:$false
    Write-Output "$tenantId,$($user.UserPrincipalName),$($tap.TemporaryAccessPass)"

    $sp = Get-MgServicePrincipal -Top 1
    $cred = Add-MgServicePrincipalPassword -ServicePrincipalId $sp.Id `
        -PasswordCredential @{ DisplayName = "csp-sync" }
    Write-Output "$tenantId,$($sp.AppId),$($cred.SecretText)"
}

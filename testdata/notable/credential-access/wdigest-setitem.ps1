Set-ItemProperty -Path HKLM:\SYSTEM\CurrentControlSet\Control\SecurityProviders\WDigest -Name UseLogonCredential -Value 1
Invoke-Command -ScriptBlock { gpupdate /force /wait:0 }

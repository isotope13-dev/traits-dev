import ldap3
conn = ldap3.Connection("ldap://directory.example")
conn.search("DC=example,DC=org", "(objectClass=computer)", attributes=["ms-Mcs-AdmPwd"])
print("msDS-AllowedToActOnBehalfOfOtherIdentity")

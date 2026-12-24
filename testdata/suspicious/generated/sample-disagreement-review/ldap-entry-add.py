import ldap3
conn = ldap3.Connection("ldap://directory.example")
conn.add("CN=host,DC=example,DC=org", ["computer"], {"objectClass": "computer", "unicodePwd": b"test"})

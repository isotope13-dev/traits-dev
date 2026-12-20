import ldap3

conn = ldap3.Connection(
    ldap3.Server("dc.example"),
    user="reader",
    password="x",
    auto_bind=True,
)
conn.search("dc=example", "(objectClass=computer)", attributes=["cn"])
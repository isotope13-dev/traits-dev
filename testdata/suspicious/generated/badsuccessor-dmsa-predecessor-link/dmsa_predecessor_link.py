# Creates a delegated managed service account and links it to a predecessor
# account through msDS-ManagedAccountPrecededByLink.
from impacket.ldap import ldap


def add_dmsa(conn, dmsa_dn, predecessor_dn):
    attributes = {
        'sAMAccountName': 'svc-migrate$',
        'msDS-DelegatedMSAState': 2,
        'msDS-ManagedAccountPrecededByLink': predecessor_dn,
    }
    return conn.add(dmsa_dn, ['msDS-DelegatedManagedServiceAccount'], attributes=attributes)

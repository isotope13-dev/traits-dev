#!/bin/bash
# Look up the current key version number for one test account before writing a keytab.
username="${1}"
user_kvno=$(ldapsearch -H ldaps://localhost -D "Administrator@${REALM}" -w "${ADMIN_PASS}" -b "CN=Users,${DOMAIN_DN}" -LLL "(&(objectClass=user)(sAMAccountName=${username}))" msDS-KeyVersionNumber | sed -n 's/^msDS-KeyVersionNumber: \(.*\)/\1/p')
echo "kvno=${user_kvno}"

#!/bin/sh
ldapsearch -x -H ldap://dc01 -b "DC=corp,DC=local" '(&(objectCategory=person)(objectClass=user))' sAMAccountName description > users.txt

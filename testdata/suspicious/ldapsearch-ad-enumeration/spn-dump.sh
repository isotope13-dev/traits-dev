#!/bin/sh
ldapsearch -x -H ldap://dc01 -D "$U" -w "$P" -b "DC=corp,DC=local" "(servicePrincipalName=*)" sAMAccountName servicePrincipalName > spns.txt

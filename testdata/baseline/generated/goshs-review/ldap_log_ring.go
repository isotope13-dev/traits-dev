package ldaplog

import "fmt"

type Ring struct{}

func (r *Ring) Add(msg []byte) {}

var LDAPLog Ring

func record(msg []byte, src string) string {
	LDAPLog.Add(msg)
	return fmt.Sprintf("LDAP connection from %s", src)
}

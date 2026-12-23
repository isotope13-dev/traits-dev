package ldapcapture

import "fmt"

const tagBindReq = 0x60

func recordBind(src, dn, password string) string {
	return fmt.Sprintf("LDAP bind from %s dn=%q password=%q", src, dn, password)
}

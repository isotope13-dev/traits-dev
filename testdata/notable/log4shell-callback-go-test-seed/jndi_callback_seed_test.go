package secvec

import "testing"

func TestJndiSeedStaysInert(t *testing.T) {
	seeds := []string{
		`${jndi:ldap://127.0.0.1:1389/Exploit}`,
		`SELECT 1`,
	}
	for _, s := range seeds {
		if len(s) == 0 {
			t.Fatalf("empty seed")
		}
	}
}

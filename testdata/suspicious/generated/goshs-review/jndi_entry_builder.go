package jndi

func buildEntry(dn, className, codeBase string) [][]string {
	return [][]string{
		{"javaClassName", className},
		{"javaCodeBase", codeBase},
		{"objectClass", "javaNamingReference"},
		{"javaFactory", className},
	}
}

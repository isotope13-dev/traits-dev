package ldap

const RBCDAttribute = "msDS-AllowedToActOnBehalfOfOtherIdentity"

func ReadAttribute(attrs map[string][]string) []string {
	return attrs[RBCDAttribute]
}

package forge

func NewGoldenTicket(realm, user, krbtgtKeyHex string, domainSID string) ([]byte, error) {
	// Variant: renamed forge routine with krbtgt key and domain SID.
	return assembleTicket("krbtgt", krbtgtKeyHex, domainSID, user), nil
}

func assembleTicket(*string, *string, string, string) []byte { return nil }

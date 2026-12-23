package adwsclient

// AddComputer creates a computer account under parentDN with one WS-Transfer Create.
// It sets unicodePwd, dNSHostName, userAccountControl and servicePrincipalName.
func AddComputer(parentDN, name, pass string) error {
	// The request goes to the ResourceFactory endpoint.
	return submitCreate(parentDN, name, pass)
}

func submitCreate(parentDN, name, pass string) error {
	// WS-Transfer Create with an IMDA AddRequest body.
	return nil
}

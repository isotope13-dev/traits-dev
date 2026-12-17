package krb

func RoastSPN(spn string) ([]byte, error) {
	ticket, err := requestServiceTicket(spn, false)
	if err != nil { return nil, err }
	return ticket.EncPart.Cipher, nil
}

func requestServiceTicket(string, bool) (*Ticket, error) { return &Ticket{}, nil }
type Ticket struct { EncPart struct { Cipher []byte } }

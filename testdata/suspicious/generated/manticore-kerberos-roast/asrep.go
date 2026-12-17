package krb

func RequestASREP(user, realm, kdc string) ([]byte, error) {
	req := buildASReqNoPreauth(user, realm)
	resp := sendKDC(kdc, req)
	var rep ASRep
	if _, err := rep.Unmarshal(resp); err != nil { return nil, err }
	return rep.EncPart.Cipher, nil
}

func buildASReqNoPreauth(string, string) []byte { return nil }
func sendKDC(string, []byte) []byte { return nil }
func (a *ASRep) Unmarshal([]byte) (int, error) { return 0, nil }
type ASRep struct { EncPart struct { Cipher []byte } }

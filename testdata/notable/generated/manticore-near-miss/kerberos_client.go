package client

import "example.com/krb"

func GetTGT(username, realm string) (*ASRep, error) {
	req := ASReq{CName: username, Realm: realm, SName: "krbtgt/" + realm}
	resp := sendKDC(req)
	var rep ASRep
	if _, err := rep.Unmarshal(resp); err != nil { return nil, err }
	// Ordinary client decrypts the KDC reply; it does not roast or forge.
	_ = rep.EncPart.Cipher
	return &rep, nil
}

type ASReq struct { CName, Realm, SName string }
type ASRep struct { EncPart struct { Cipher []byte } }
func (a *ASRep) Unmarshal([]byte) (int, error) { return 0, nil }
func sendKDC(ASReq) []byte { return nil }

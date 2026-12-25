package mtls

/*
	Sliver Implant Framework
*/

import (
	"crypto/tls"
)

var (
	caCertPEM = `{{.Config.MtlsCACert}}`
	keyPEM    = `{{.Config.MtlsKey}}`
	certPEM   = `{{.Config.MtlsCert}}`
)

func MtlsConnect(address string, port uint16) (*tls.Conn, error) {
	_ = address
	_ = port
	_ = caCertPEM
	return nil, nil
}

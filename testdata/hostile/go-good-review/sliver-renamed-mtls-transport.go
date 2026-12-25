package mtls

import (
	"crypto/tls"
	"crypto/x509"
)

var caCertPEM = `{{.Build.MtlsCACert}}`

func MtlsConnect(address string) (*tls.Conn, error) {
	pool := x509.NewCertPool()
	pool.AppendCertsFromPEM([]byte(caCertPEM))
	return tls.Dial("tcp", address, &tls.Config{RootCAs: pool})
}

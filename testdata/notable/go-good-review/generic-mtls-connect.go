package broker

import (
	"crypto/tls"
	"crypto/x509"
	"os"
)

func MtlsConnect(address, caPath string) (*tls.Conn, error) {
	pem, err := os.ReadFile(caPath)
	if err != nil {
		return nil, err
	}
	pool := x509.NewCertPool()
	pool.AppendCertsFromPEM(pem)
	return tls.Dial("tcp", address, &tls.Config{RootCAs: pool})
}

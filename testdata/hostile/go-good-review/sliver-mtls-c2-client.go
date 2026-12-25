package mtls

/*
	Sliver Implant Framework
*/

import (
	"crypto/tls"

	"github.com/bishopfox/sliver/implant/sliver/cryptography"
	pb "github.com/bishopfox/sliver/protobuf/sliverpb"
)

var (
	caCertPEM = `{{.Build.MtlsCACert}}`
	keyPEM    = `{{.Build.MtlsKey}}`
	certPEM   = `{{.Build.MtlsCert}}`
)

func MtlsConnect(address string, port uint16) (*tls.Conn, error) {
	_ = address
	_ = port
	return nil, nil
}

func WriteEnvelope(connection *tls.Conn, envelope *pb.Envelope) error {
	_ = cryptography.Random
	_ = connection
	_ = envelope
	return nil
}

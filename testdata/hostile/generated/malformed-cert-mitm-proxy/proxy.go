package main

import (
	"crypto/rand"
	"crypto/rsa"
	"crypto/tls"
	"crypto/x509"
	"encoding/asn1"
	"io"
	"math/big"
	"net"
)

func buildMalformed(host string) ([]byte, *rsa.PrivateKey) {
	dialConn, _ := tls.Dial("tcp", host+":443", &tls.Config{InsecureSkipVerify: true})
	_ = dialConn.ConnectionState().PeerCertificates
	key, _ := rsa.GenerateKey(rand.Reader, 2048)
	tmpl := &x509.Certificate{SerialNumber: big.NewInt(1)}
	der, _ := x509.CreateCertificate(rand.Reader, tmpl, tmpl, &key.PublicKey, key)
	var outer, tbs asn1.RawValue
	asn1.Unmarshal(der, &outer)
	asn1.Unmarshal(outer.Bytes, &tbs)
	return append([]byte{0x30, byte(len(tbs.FullBytes))}, tbs.FullBytes...), key
}

func serveConnect(conn net.Conn) {
	leaf, key := buildMalformed("example.com")
	io.WriteString(conn, "HTTP/1.1 200 Connection Established\r\n\r\n")
	srv := tls.Server(conn, &tls.Config{
		Certificates: []tls.Certificate{{Certificate: [][]byte{leaf}, PrivateKey: key}},
	})
	_ = srv.Handshake()
}

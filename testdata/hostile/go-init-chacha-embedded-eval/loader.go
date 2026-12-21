package fixture

import (
	"context"
	_ "embed"

	aead "golang.org/x/crypto/chacha20poly1305"
)

//go:embed resources/example.dat
var record []byte

func init() {
	script, err := unpack(record)
	if err != nil {
		return
	}
	var interpreter fixtureRunner
	interpreter.EvalWithContext(context.Background(), script)
}

func unpack(record []byte) (string, error) {
	reader, err := aead.NewX(make([]byte, 32))
	if err != nil {
		return "", err
	}
	clear, err := reader.Open(nil, make([]byte, reader.NonceSize()), record, nil)
	return string(clear), err
}

type fixtureRunner struct{}

func (fixtureRunner) EvalWithContext(context.Context, string) {}

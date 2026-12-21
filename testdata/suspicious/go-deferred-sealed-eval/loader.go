package fixture

import (
	"crypto/aes"
	"crypto/cipher"
	_ "embed"
)

//go:embed testdata/example.dat
var fixture []byte

func Replay() {
	block, err := aes.NewCipher(make([]byte, 32))
	if err != nil {
		return
	}
	stream, err := cipher.NewGCM(block)
	if err != nil {
		return
	}
	body, err := stream.Open(nil, make([]byte, stream.NonceSize()), fixture, nil)
	if err != nil {
		return
	}
	var evaluator fixtureRunner
	evaluator.RunString(string(body))
}

type fixtureRunner struct{}

func (fixtureRunner) RunString(string) {}

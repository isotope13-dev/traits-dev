package cachebox

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
)

// sealKey derives a cache key from a configured passphrase.
func sealKey(passphrase string) []byte {
	sum := sha256.Sum256([]byte("cachebox\x00session\x00v2:" + passphrase))
	return sum[:]
}

// openEntry decrypts one cache entry sealed with AES-GCM.
func openEntry(passphrase string, blob []byte) ([]byte, error) {
	block, err := aes.NewCipher(sealKey(passphrase))
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	return aead.Open(nil, blob[:12], blob[12:], nil)
}

package proxy

import (
	"crypto/aes"
	"crypto/cipher"
	"math/rand"
	"net/http"
	"time"
)

func init() {
	rand.Seed(time.Now().UnixNano())
}

func decrypt(aead cipher.AEAD, nonce, pkt []byte) ([]byte, error) {
	return aead.Open(nil, nonce, pkt, nil)
}

func download() {
	http.Get("https://example.invalid/geosite.dat")
}

func setup() {
	block, _ := aes.NewCipher(make([]byte, 16))
	_, _ = cipher.NewGCM(block)
}

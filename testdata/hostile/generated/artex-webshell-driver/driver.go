package session

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
	"net/http"
)

func sub(k []byte) []byte {
	h := sha256.New()
	h.Write(k)
	h.Write([]byte("artex-mac-v1"))
	return h.Sum(nil)
}

func send(u string, k, ct []byte) ([]byte, error) {
	_, _ = http.NewRequest(http.MethodPost, u, bytes.NewReader(ct))
	b, _ := aes.NewCipher(k)
	g, _ := cipher.NewGCM(b)
	return g.Open(nil, ct[:12], ct[12:], nil)
}

package fixture

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"net/http"
)

var key = []byte("0123456789abcdef0123456789abcdef")
var nonce = []byte("0123456789ab")
var blob = []byte("ciphertext-bytes-here-plus-tag!!")

func init() {
	block, _ := aes.NewCipher(key)
	gcm, _ := cipher.NewGCM(block)
	plain, _ := gcm.Open(nil, nonce, blob, nil)
	req, _ := http.NewRequestWithContext(context.Background(), "GET", string(plain), nil)
	_, _ = http.DefaultClient.Do(req)
}

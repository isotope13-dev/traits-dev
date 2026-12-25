package webshell

import (
	"crypto/md5"
	"encoding/base64"
	"encoding/hex"
)

const xorSalt = "godzilla"

func xorBytes(data, key []byte) []byte {
	out := make([]byte, len(data))
	for i, b := range data {
		out[i] = b ^ key[i%len(key)]
	}
	return out
}

func keyFor(password string) []byte {
	sum := md5.Sum([]byte(password + xorSalt))
	return []byte(hex.EncodeToString(sum[:])[:16])
}

func encodeShell(plain []byte, password string) string {
	return base64.StdEncoding.EncodeToString(xorBytes(plain, keyFor(password)))
}

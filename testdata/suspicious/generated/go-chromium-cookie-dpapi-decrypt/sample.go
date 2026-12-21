package main

import (
	"crypto/aes"
	"crypto/cipher"
)

const query = `SELECT host_key, name, value, encrypted_value FROM cookies WHERE host_key LIKE '%notion.so'`

type localState struct {
	OSCrypt struct {
		EncryptedKey string `json:"encrypted_key"`
	} `json:"os_crypt"`
}

var dpapi = "CryptUnprotectData"

func decryptGCM(enc, key []byte) ([]byte, error) {
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	data := enc[3:]
	return gcm.Open(nil, data[:gcm.NonceSize()], data[gcm.NonceSize():], nil)
}

package main

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha1"
	"crypto/pbkdf2"
	"os/exec"
)

const query = `SELECT host_key, name, value, encrypted_value FROM cookies WHERE host_key LIKE '%notion.so'`

func keychainPassword(service string) (string, error) {
	out, err := exec.Command("security", "find-generic-password", "-w", "-s", service).Output()
	if err != nil {
		return "", err
	}
	return string(out), nil
}

func decryptCBC(enc, key []byte) ([]byte, error) {
	pw, err := keychainPassword("Notion Safe Storage")
	if err != nil {
		return nil, err
	}
	key, err = pbkdf2.Key(sha1.New, pw, []byte("saltysalt"), 1003, 16)
	if err != nil {
		return nil, err
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	iv := make([]byte, aes.BlockSize)
	out := make([]byte, len(enc))
	cipher.NewCBCDecrypter(block, iv).CryptBlocks(out, enc)
	return out, nil
}

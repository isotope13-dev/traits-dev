package config

import "encoding/hex"

const xorKey = "k3y-example-0123"

// decode reverses a repeating-key XOR applied to a hex-encoded value.
func decode(s string) string {
	b, _ := hex.DecodeString(s)
	for i := range b {
		b[i] ^= xorKey[i%len(xorKey)]
	}
	return string(b)
}

var Endpoint = decode("0a0b0c0d0e0f")

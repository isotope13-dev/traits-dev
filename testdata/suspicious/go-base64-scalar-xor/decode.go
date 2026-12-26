package decode

import "encoding/base64"

func recover(enc string, key byte) []byte {
	raw, _ := base64.StdEncoding.DecodeString(enc)
	out := make([]byte, len(raw))
	for i, b := range raw {
		out[i] = b ^ key
	}
	return out
}

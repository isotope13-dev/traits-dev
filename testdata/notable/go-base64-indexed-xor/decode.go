package codec

import "encoding/base64"

func decode(enc, key []byte) ([]byte, error) {
	raw := make([]byte, base64.StdEncoding.DecodedLen(len(enc)))
	n, err := base64.StdEncoding.Decode(raw, enc)
	if err != nil {
		return nil, err
	}
	out := make([]byte, n)
	for i, b := range raw[:n] {
		out[i] = b ^ key[i%len(key)]
	}
	return out, nil
}

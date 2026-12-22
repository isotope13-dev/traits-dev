package digest

import "encoding/hex"

// parseDigest decodes a hex digest and folds its bytes into one check byte.
func parseDigest(s string) byte {
	b, _ := hex.DecodeString(s)
	var v byte
	for i := range b {
		v ^= b[i]
	}
	return v
}

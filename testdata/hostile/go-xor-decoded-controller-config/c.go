package cfg

import "encoding/hex"

const mask = "Zq3Lw8Rn5Tx1Vb7K"

func unmask(s string) string {
	b, _ := hex.DecodeString(s)
	for i := range b {
		b[i] ^= mask[i%len(mask)]
	}
	return string(b)
}

var ControllerURL = unmask("32420b1e2b6d5c1c5a4ba37a1b3c5e")

var ControllerURLAlt = unmask("32420b1e2b6d5c1c5a4ba37a1b3d5f")
